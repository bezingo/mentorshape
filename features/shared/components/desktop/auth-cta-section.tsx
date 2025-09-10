'use client'

import Link from 'next/link'
import { ArrowRight, Users, Target, UserCheck } from 'lucide-react'

export function AuthCTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Join thousands of professionals who are accelerating their growth with AI-powered mentorship
          </p>
        </div>
        
        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link
            href="/auth/signup?intent=mentee"
            className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            <div className="text-center">
              <div className="inline-flex p-3 rounded-lg bg-blue-500/20 mb-4 group-hover:bg-blue-500/30 transition-colors">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">I want mentorship</h3>
              <p className="text-blue-100 mb-4">Get guidance to achieve your goals</p>
              <div className="flex items-center justify-center text-white group-hover:text-blue-200">
                <span className="mr-2">Get Started</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
          
          <Link
            href="/auth/signup?intent=mentor"
            className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            <div className="text-center">
              <div className="inline-flex p-3 rounded-lg bg-emerald-500/20 mb-4 group-hover:bg-emerald-500/30 transition-colors">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">I want to mentor</h3>
              <p className="text-blue-100 mb-4">Share expertise and monetize your time</p>
              <div className="flex items-center justify-center text-white group-hover:text-blue-200">
                <span className="mr-2">Get Started</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
          
          <Link
            href="/auth/signup?intent=both"
            className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            <div className="text-center">
              <div className="inline-flex p-3 rounded-lg bg-purple-500/20 mb-4 group-hover:bg-purple-500/30 transition-colors">
                <UserCheck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">I want both</h3>
              <p className="text-blue-100 mb-4">Mentor others while getting mentorship</p>
              <div className="flex items-center justify-center text-white group-hover:text-blue-200">
                <span className="mr-2">Get Started</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>
        
        {/* Existing User CTA */}
        <div className="text-center">
          <p className="text-blue-100 mb-4">Already have an account?</p>
          <Link
            href="/auth/login"
            className="inline-flex items-center gap-2 text-white hover:text-blue-200 font-semibold transition-colors"
          >
            Sign In
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
