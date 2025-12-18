"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function DemoScanPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to demo user hash
    router.replace("/scan/demo-hash-550e8400-e29b-41d4-a716-446655440001")
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center">
      <div className="text-center">
        <div className="h-8 w-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Loading demo emergency profile...</p>
      </div>
    </div>
  )
}
