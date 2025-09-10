import { Brain, Users, Video, BarChart3, MessageCircle, Calendar } from 'lucide-react'

export function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: 'AI Goal Creation & Tracking',
      description: 'Let our AI help you create SMART goals and track your progress with personalized insights and recommendations.',
      color: 'text-blue-600 bg-blue-100'
    },
    {
      icon: Users,
      title: 'Smart Mentor Matching',
      description: 'Our algorithm matches you with the perfect mentor based on your goals, experience, and learning style.',
      color: 'text-indigo-600 bg-indigo-100'
    },
    {
      icon: Video,
      title: 'Video Collaboration Sessions',
      description: 'Conduct seamless video mentoring sessions with built-in tools for screen sharing and collaborative editing.',
      color: 'text-purple-600 bg-purple-100'
    },
    {
      icon: BarChart3,
      title: 'Progress Analytics',
      description: 'Visualize your growth with detailed analytics, milestone tracking, and achievement celebrations.',
      color: 'text-green-600 bg-green-100'
    },
    {
      icon: MessageCircle,
      title: 'Real-time Chat',
      description: 'Stay connected with your mentor through instant messaging, file sharing, and quick check-ins.',
      color: 'text-orange-600 bg-orange-100'
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Effortlessly schedule sessions with automated calendar integration and timezone management.',
      color: 'text-pink-600 bg-pink-100'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful tools and AI-driven insights to accelerate your mentorship journey
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-lg ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
