import { OrganizationHeader } from '@/features/organizations/components/desktop/organization-header'
import { OrganizationSidebar } from '@/features/organizations/components/desktop/organization-sidebar'

export default function OrganizationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <OrganizationSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <OrganizationHeader />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
