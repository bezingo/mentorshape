'use client'

import { useRouter } from 'next/navigation'
import { Brain, Target, Users, UserCheck } from 'lucide-react'
import Link from 'next/link'

export function RoleSelection() {
  const router = useRouter()

  const roles = [
    {
      id: 'mentee',
      icon: Target,
      title: 'I want mentorship',
      description: 'Get guidance from experienced professionals to achieve your goals',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      id: 'mentor',
      icon: Users,
      title: 'I want to mentor',
      description: 'Share your expertise, build your network, and monetize your time',
      color: 'from-emerald-500 to-emerald-600',
      hoverColor: 'hover:from-emerald-600 hover:to-emerald-700'
    },
    {
      id: 'both',
      icon: UserCheck,
      title: 'I want both',
      description: 'Mentor others while getting mentorship in different areas',
      color: 'from-purple-500 to-purple-600',
      hoverColor: 'hover:from-purple-600 hover:to-purple-700'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-6">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-gray-900">Mentorshape</span>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          How do you want to use Mentorshape?
        </h1>
        <p className="text-gray-600">
          Choose your path to get started with AI-powered mentorship
        </p>
      </div>

      {/* Role Cards */}
      <div className="space-y-4">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => router.push(`/auth/signup?intent=${role.id}&step=signup`)}
            className={`w-full p-6 rounded-xl bg-gradient-to-r ${role.color} ${role.hoverColor} text-white transition-all duration-300 hover:scale-105 hover:shadow-lg group`}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
                <role.icon className="h-6 w-6" />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-xl font-semibold mb-2">{role.title}</h3>
                <p className="text-white/90 leading-relaxed">{role.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Login Link */}
      <div className="text-center pt-4">
        <p className="text-gray-600">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
