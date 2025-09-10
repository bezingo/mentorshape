import { PublicHeader } from '@/features/shared/components/desktop/public-header'
import { PublicFooter } from '@/features/shared/components/desktop/public-footer'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />
      <main className="pt-16">
        {children}
      </main>
      <PublicFooter />
    </div>
  )
}
