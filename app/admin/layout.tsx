import { DashboardLayout } from '@/features/shared/components/layout/desktop/dashboard-layout'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardLayout userRole="admin">
      <div className="p-6">
        {children}
      </div>
    </DashboardLayout>
  )
}