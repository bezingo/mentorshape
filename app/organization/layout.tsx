import { DashboardLayout } from '@/features/shared/components/layout/desktop/dashboard-layout'

export default function OrganizationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardLayout userRole="org_admin">
      <div className="p-6">
        {children}
      </div>
    </DashboardLayout>
  )
}
