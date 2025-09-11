import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/prisma'
import { emailClient, isResendConfigured } from '@/lib/integrations/resend/client'
import { teamInvitationSchema } from '@/features/organizations/validations/org-schemas'
import { getAppUrl } from '@/lib/config'
import { randomBytes } from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { email, role, personalMessage } = teamInvitationSchema.parse(body)

    // Get user's organization (assuming user is org admin)
    const userProfile = await prisma.profiles.findUnique({
      where: { id: user.id },
      include: {
        organization_users: {
          include: {
            organizations: true
          }
        }
      }
    })

    if (!userProfile || userProfile.organization_users.length === 0) {
      return NextResponse.json(
        { error: 'No organization found for user' },
        { status: 403 }
      )
    }

    // Check if user has admin access to invite others
    const orgUser = userProfile.organization_users.find(ou => ou.role === 'admin')
    if (!orgUser) {
      return NextResponse.json(
        { error: 'Insufficient permissions to invite team members' },
        { status: 403 }
      )
    }

    const organization = orgUser.organizations

    // Check if email is already invited or is a member
    const existingInvite = await prisma.org_invitations.findFirst({
      where: {
        org_id: organization.id,
        email,
        status: 'pending'
      }
    })

    if (existingInvite) {
      return NextResponse.json(
        { error: 'User has already been invited to this organization' },
        { status: 400 }
      )
    }

    const existingMember = await prisma.profiles.findFirst({
      where: {
        organization_users: {
          some: {
            org_id: organization.id,
            profiles: {
              users: {
                email
              }
            }
          }
        }
      }
    })

    if (existingMember) {
      return NextResponse.json(
        { error: 'User is already a member of this organization' },
        { status: 400 }
      )
    }

    // Generate invitation token
    const token = randomBytes(32).toString('hex')

    // Create invitation record
    const invitation = await prisma.org_invitations.create({
      data: {
        org_id: organization.id,
        email,
        role,
        token,
        status: 'pending',
        invited_by: user.id,
      }
    })

    // Send invitation email (if Resend is configured)
    const appUrl = getAppUrl()
    const inviteUrl = `${appUrl}/auth/organization/accept-invite?token=${token}`
    
    if (isResendConfigured()) {
      try {
        await emailClient.sendCustomEmail({
          to: email,
          subject: `Invitation to join ${organization.name} on Mentorshape`,
          html: getInvitationEmailTemplate({
            organizationName: organization.name,
            inviterName: userProfile.full_name || user.email || 'A team member',
            role,
            inviteUrl,
            personalMessage,
          }),
        })
      } catch (emailError) {
        console.error('Failed to send invitation email:', emailError)
        // Don't fail the API call if email fails - invitation is still created
      }
    } else {
      console.warn('Resend not configured - invitation created but email not sent')
    }

    return NextResponse.json({
      message: 'Invitation sent successfully',
      invitation: {
        id: invitation.id,
        email: invitation.email,
        role: invitation.role,
        token: invitation.token,
        inviteUrl,
      },
    }, { status: 201 })

  } catch (error) {
    console.error('Team invitation error:', error)
    
    if (error instanceof Error && error.message.includes('validation')) {
      return NextResponse.json(
        { error: 'Invalid invitation data' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function getInvitationEmailTemplate({
  organizationName,
  inviterName,
  role,
  inviteUrl,
  personalMessage,
}: {
  organizationName: string
  inviterName: string
  role: string
  inviteUrl: string
  personalMessage?: string
}) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Invitation to ${organizationName}</title>
      </head>
      <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 40px;">
          <h1 style="color: #2563eb;">You're invited to join ${organizationName}! 🎉</h1>
        </div>
        
        <div style="background-color: #f8fafc; padding: 30px; border-radius: 8px; margin-bottom: 30px;">
          <h2 style="color: #1e293b;">Hi there!</h2>
          <p style="color: #475569; line-height: 1.6;">
            <strong>${inviterName}</strong> has invited you to join <strong>${organizationName}</strong> 
            on Mentorshape as a <strong>${role}</strong>.
          </p>
          
          ${personalMessage ? `
            <div style="background-color: #e0f2fe; padding: 20px; border-radius: 6px; margin: 20px 0;">
              <h3 style="color: #0369a1; margin: 0 0 10px 0;">Personal Message:</h3>
              <p style="color: #0c4a6e; margin: 0; font-style: italic;">"${personalMessage}"</p>
            </div>
          ` : ''}
          
          <p style="color: #475569; line-height: 1.6;">
            Mentorshape is an AI-powered mentorship platform that helps teams achieve their goals 
            through meaningful mentor-mentee relationships and collaborative learning.
          </p>
          
          <div style="margin: 30px 0;">
            <a href="${inviteUrl}" 
               style="background-color: #2563eb; color: white; padding: 12px 24px; 
                      text-decoration: none; border-radius: 6px; display: inline-block;">
              Accept Invitation
            </a>
          </div>
          
          <p style="color: #64748b; font-size: 14px;">
            This invitation will expire in 7 days. If you have any questions, please contact ${inviterName}.
          </p>
        </div>
        
        <div style="color: #64748b; font-size: 14px; text-align: center;">
          <p>Need help? Reply to this email or visit our help center.</p>
          <p>&copy; 2024 Mentorshape. All rights reserved.</p>
        </div>
      </body>
    </html>
  `
}
