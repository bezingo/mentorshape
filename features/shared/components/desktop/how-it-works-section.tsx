import { UserPlus, Search, Video, TrendingUp, DollarSign, Network } from 'lucide-react'

export function HowItWorksSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How Mentorshape Works
          </h2>
          <p className="text-xl text-gray-600">
            Simple steps to transform your career and achieve your goals
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* For Mentees */}
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">For Mentees</h3>
              <p className="text-gray-600">Get the guidance you need to reach your goals</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <UserPlus className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">1. Set Your Goals</h4>
                  <p className="text-gray-600">Use our AI to create specific, measurable goals tailored to your aspirations.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Search className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">2. Get Matched</h4>
                  <p className="text-gray-600">Our smart algorithm connects you with mentors who align with your goals and learning style.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Video className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">3. Start Learning</h4>
                  <p className="text-gray-600">Engage in video sessions, chat conversations, and collaborative goal planning.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">4. Achieve Success</h4>
                  <p className="text-gray-600">Track your progress, celebrate milestones, and accelerate your growth.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* For Mentors */}
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-emerald-600 mb-4">For Mentors</h3>
              <p className="text-gray-600">Share your expertise and build your network</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <UserPlus className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">1. Share Your Expertise</h4>
                  <p className="text-gray-600">Create your mentor profile highlighting your skills, experience, and areas of expertise.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <Search className="h-6 w-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">2. Connect with Mentees</h4>
                  <p className="text-gray-600">Get matched with mentees who can benefit from your knowledge and experience.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">3. Monetize Your Time</h4>
                  <p className="text-gray-600">Set your rates for paid sessions while also offering free mentorship hours.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Network className="h-6 w-6 text-pink-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">4. Grow Your Network</h4>
                  <p className="text-gray-600">Build meaningful professional relationships and expand your influence in your field.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
