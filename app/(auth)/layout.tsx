import { AuthHeader } from '@/features/shared/components/layout/desktop/auth-header'
import { AuthSidebar } from '@/features/shared/components/layout/desktop/auth-sidebar'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <AuthSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AuthHeader />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
