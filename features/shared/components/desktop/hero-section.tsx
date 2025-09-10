'use client'

import Link from 'next/link'
import { ArrowRight, Brain, Users, Target } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 pt-20 pb-16">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            <span className="block">AI-Powered</span>
            <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Mentorship Platform
            </span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Connect with expert mentors, create meaningful goals, and accelerate your personal and professional growth with AI-driven insights.
          </p>
          
          {/* Value Propositions */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-gray-700">
              <Brain className="h-5 w-5 text-blue-600" />
              <span className="font-medium">AI Goal Creation</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Users className="h-5 w-5 text-indigo-600" />
              <span className="font-medium">Smart Matching</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Target className="h-5 w-5 text-purple-600" />
              <span className="font-medium">Progress Tracking</span>
            </div>
          </div>
          
          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link
              href="/auth/signup?intent=mentee"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              Find a Mentor
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/auth/signup?intent=mentor"
              className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-gray-200 hover:border-gray-300 transition-colors flex items-center justify-center gap-2"
            >
              Become a Mentor
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          
          {/* Social Proof */}
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-4">Trusted by professionals from</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="text-2xl font-bold text-gray-400">Google</div>
              <div className="text-2xl font-bold text-gray-400">Microsoft</div>
              <div className="text-2xl font-bold text-gray-400">Apple</div>
              <div className="text-2xl font-bold text-gray-400">Meta</div>
              <div className="text-2xl font-bold text-gray-400">Netflix</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
