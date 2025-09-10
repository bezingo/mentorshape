import { prisma } from '@/lib/prisma'

// Example database operations for your Mentorshape platform

export async function getUserProfile(userId: string) {
  return await prisma.profiles.findUnique({
    where: { id: userId },
    include: {
      organization_users: {
        include: {
          organizations: true
        }
      },
      career: true,
      education: true,
      traits: true
    }
  })
}

export async function getUserGoals(userId: string) {
  return await prisma.goals.findMany({
    where: { user_id: userId },
    include: {
      goal_smarts: true,
      goal_documents: true,
      goal_mentor_notes: true,
      goal_weekly_checkins: {
        orderBy: { created_at: 'desc' },
        take: 5 // Get last 5 check-ins
      }
    },
    orderBy: { created_at: 'desc' }
  })
}

export async function getOrganizationWithUsers(orgId: number) {
  return await prisma.organizations.findUnique({
    where: { id: orgId },
    include: {
      organization_users: {
        include: {
          profiles: true
        }
      }
    }
  })
}

export async function getActiveCollaborations(userId: string) {
  return await prisma.collaborations.findMany({
    where: {
      OR: [
        { mentor_id: userId },
        { mentee_id: userId }
      ]
      // Note: check if there's a status field in your schema
    },
    include: {
      profiles_collaborations_mentor_idToprofiles: true,
      profiles_collaborations_mentee_idToprofiles: true,
      collaboration_sessions: {
        orderBy: { created_at: 'desc' },
        take: 3
      }
    }
  })
}

export async function createGoal(data: {
  user_id: string
  title: string
  elevator_pitch: string
  expected_completion_date?: Date
  category?: 'Personal_Development' | 'Career_Advice' | 'Financial_Advice' | 'Entrepreneurship'
}) {
  return await prisma.goals.create({
    data: {
      ...data,
      category: data.category || 'Personal_Development',
      progress: 0
    },
    include: {
      goal_smarts: true,
      goal_documents: true
    }
  })
}

// Type exports for use in your components
export type UserProfileWithRelations = Awaited<ReturnType<typeof getUserProfile>>
export type UserGoalsWithRelations = Awaited<ReturnType<typeof getUserGoals>>
export type OrganizationWithUsers = Awaited<ReturnType<typeof getOrganizationWithUsers>>
export type ActiveCollaborations = Awaited<ReturnType<typeof getActiveCollaborations>>
