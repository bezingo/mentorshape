import { DashboardLayout } from '@/features/shared/components/layout/desktop/dashboard-layout'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardLayout userRole="user">
      <div className="p-6">
        {children}
      </div>
    </DashboardLayout>
  )
}
