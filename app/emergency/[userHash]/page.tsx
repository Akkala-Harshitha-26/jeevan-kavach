"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect } from "react"

export default function LegacyEmergencyPage() {
  const params = useParams()
  const router = useRouter()
  const userHash = params.userHash as string

  useEffect(() => {
    // Redirect to the new scan route
    if (userHash) {
      router.replace(`/scan/${userHash}`)
    }
  }, [userHash, router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center">
      <div className="text-center">
        <div className="h-8 w-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Redirecting to emergency scan...</p>
      </div>
    </div>
  )
}
