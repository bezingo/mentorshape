import { HeroSection } from '@/features/shared/components/desktop/hero-section'
import { FeaturesSection } from '@/features/shared/components/desktop/features-section'
import { HowItWorksSection } from '@/features/shared/components/desktop/how-it-works-section'
import { AuthCTASection } from '@/features/shared/components/desktop/auth-cta-section'
import { DebugEnv } from '@/components/debug-env'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Features Section */}
      <FeaturesSection />
      
      {/* How It Works Section */}
      <HowItWorksSection />
      
      {/* Auth CTA Section */}
      <AuthCTASection />
      
      {/* Debug Component - Remove after fixing */}
      <DebugEnv />
    </div>
  )
}