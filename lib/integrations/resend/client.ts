import { Resend } from 'resend'

// Initialize Resend with environment check
const getResendClient = () => {
  const apiKey = process.env.RESEND_API_KEY || process.env.NEXT_PUBLIC_RESEND_API_KEY
  if (!apiKey) {
    throw new Error('Resend API key not configured')
  }
  return new Resend(apiKey)
}

export interface EmailTemplate {
  to: string | string[]
  subject: string
  html?: string
  text?: string
  from?: string
}

export interface WelcomeEmailData {
  userName: string
  userEmail: string
  loginUrl: string
}

export interface GoalReminderData {
  userName: string
  goalTitle: string
  dueDate: string
  goalUrl: string
}

export interface MentorshipInviteData {
  mentorName: string
  menteeName: string
  sessionDate: string
  sessionUrl: string
}

export class ResendEmailClient {
  private defaultFrom = 'Mentorshape <noreply@mentorshape.com>'

  async sendWelcomeEmail(data: WelcomeEmailData): Promise<void> {
    try {
      const resend = getResendClient()
      await resend.emails.send({
        from: this.defaultFrom,
        to: data.userEmail,
        subject: 'Welcome to Mentorshape! 🚀',
        html: this.getWelcomeEmailTemplate(data),
      })
    } catch (error) {
      console.error('Error sending welcome email:', error)
      throw new Error('Failed to send welcome email')
    }
  }

  async sendGoalReminder(to: string, data: GoalReminderData): Promise<void> {
    try {
      const resend = getResendClient()
      await resend.emails.send({
        from: this.defaultFrom,
        to,
        subject: `Goal Reminder: ${data.goalTitle}`,
        html: this.getGoalReminderTemplate(data),
      })
    } catch (error) {
      console.error('Error sending goal reminder:', error)
      throw new Error('Failed to send goal reminder')
    }
  }

  async sendMentorshipInvite(to: string, data: MentorshipInviteData): Promise<void> {
    try {
      const resend = getResendClient()
      await resend.emails.send({
        from: this.defaultFrom,
        to,
        subject: `Mentorship Session Invitation from ${data.mentorName}`,
        html: this.getMentorshipInviteTemplate(data),
      })
    } catch (error) {
      console.error('Error sending mentorship invite:', error)
      throw new Error('Failed to send mentorship invite')
    }
  }

  async sendCustomEmail(template: EmailTemplate): Promise<void> {
    try {
      const resend = getResendClient()
      await resend.emails.send({
        from: template.from || this.defaultFrom,
        to: template.to,
        subject: template.subject,
        html: template.html || template.text || 'No content provided',
        ...(template.text && { text: template.text }),
      })
    } catch (error) {
      console.error('Error sending custom email:', error)
      throw new Error('Failed to send email')
    }
  }

  private getWelcomeEmailTemplate(data: WelcomeEmailData): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Welcome to Mentorshape</title>
        </head>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="color: #2563eb;">Welcome to Mentorshape! 🚀</h1>
          </div>
          
          <div style="background-color: #f8fafc; padding: 30px; border-radius: 8px; margin-bottom: 30px;">
            <h2 style="color: #1e293b;">Hi ${data.userName}!</h2>
            <p style="color: #475569; line-height: 1.6;">
              We're excited to have you join our mentorship community. Mentorshape is designed to help you 
              achieve your goals through meaningful mentor-mentee relationships and collaborative learning.
            </p>
            
            <div style="margin: 30px 0;">
              <a href="${data.loginUrl}" 
                 style="background-color: #2563eb; color: white; padding: 12px 24px; 
                        text-decoration: none; border-radius: 6px; display: inline-block;">
                Get Started
              </a>
            </div>
          </div>
          
          <div style="color: #64748b; font-size: 14px; text-align: center;">
            <p>Need help? Reply to this email or visit our help center.</p>
            <p>&copy; 2024 Mentorshape. All rights reserved.</p>
          </div>
        </body>
      </html>
    `
  }

  private getGoalReminderTemplate(data: GoalReminderData): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Goal Reminder</title>
        </head>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="color: #dc2626;">Goal Reminder 📅</h1>
          </div>
          
          <div style="background-color: #fef2f2; padding: 30px; border-radius: 8px; margin-bottom: 30px;">
            <h2 style="color: #1e293b;">Hi ${data.userName}!</h2>
            <p style="color: #475569; line-height: 1.6;">
              This is a friendly reminder about your goal: <strong>"${data.goalTitle}"</strong>
            </p>
            <p style="color: #dc2626; font-weight: bold;">
              Due date: ${data.dueDate}
            </p>
            
            <div style="margin: 30px 0;">
              <a href="${data.goalUrl}" 
                 style="background-color: #dc2626; color: white; padding: 12px 24px; 
                        text-decoration: none; border-radius: 6px; display: inline-block;">
                View Goal
              </a>
            </div>
          </div>
          
          <div style="color: #64748b; font-size: 14px; text-align: center;">
            <p>&copy; 2024 Mentorshape. All rights reserved.</p>
          </div>
        </body>
      </html>
    `
  }

  private getMentorshipInviteTemplate(data: MentorshipInviteData): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Mentorship Session Invitation</title>
        </head>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="color: #059669;">Mentorship Invitation 🤝</h1>
          </div>
          
          <div style="background-color: #f0fdfa; padding: 30px; border-radius: 8px; margin-bottom: 30px;">
            <h2 style="color: #1e293b;">Hi ${data.menteeName}!</h2>
            <p style="color: #475569; line-height: 1.6;">
              <strong>${data.mentorName}</strong> has invited you to a mentorship session.
            </p>
            <p style="color: #059669; font-weight: bold;">
              Scheduled for: ${data.sessionDate}
            </p>
            
            <div style="margin: 30px 0;">
              <a href="${data.sessionUrl}" 
                 style="background-color: #059669; color: white; padding: 12px 24px; 
                        text-decoration: none; border-radius: 6px; display: inline-block;">
                Join Session
              </a>
            </div>
          </div>
          
          <div style="color: #64748b; font-size: 14px; text-align: center;">
            <p>&copy; 2024 Mentorshape. All rights reserved.</p>
          </div>
        </body>
      </html>
    `
  }
}

// Export instance - will be created when first used
export const emailClient = new ResendEmailClient()

// Helper to check if Resend is configured
export const isResendConfigured = () => {
  return !!(process.env.RESEND_API_KEY || process.env.NEXT_PUBLIC_RESEND_API_KEY)
}
