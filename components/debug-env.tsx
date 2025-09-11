'use client'

import { debugUrlConfig } from '@/lib/config'
import { useEffect, useState } from 'react'

export function DebugEnv() {
  const [config, setConfig] = useState<Record<string, unknown> | null>(null)

  useEffect(() => {
    setConfig(debugUrlConfig())
  }, [])

  if (!config) return null

  return (
    <div className="fixed bottom-4 left-4 bg-black text-white p-4 rounded-lg text-xs max-w-md z-50">
      <h3 className="font-bold mb-2">🔍 Environment Debug</h3>
      <pre className="text-xs overflow-auto max-h-40">
        {JSON.stringify(config, null, 2)}
      </pre>
    </div>
  )
}
