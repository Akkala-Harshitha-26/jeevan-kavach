"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { auth, type UserRole, type AuthUser } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, AlertTriangle, ArrowLeft } from "lucide-react"
import LoadingSpinner from "@/components/loading-spinner"

interface RequireRoleProps {
  allowedRoles: UserRole[]
  children: React.ReactNode
  requireVerification?: boolean
}

export default function RequireRole({ allowedRoles, children, requireVerification = false }: RequireRoleProps) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const currentUser = await auth.getCurrentUser()
      setUser(currentUser)
    } catch (error) {
      console.error("Auth check failed:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  // Not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-red-100 p-4 rounded-full">
                <Shield className="h-12 w-12 text-red-600" />
              </div>
            </div>
            <CardTitle className="text-red-600">Authentication Required</CardTitle>
            <CardDescription>You must be logged in to access this page</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={() => router.push("/auth/login")} className="w-full bg-red-600 hover:bg-red-700">
              Sign In
            </Button>
            <Button onClick={() => router.push("/")} variant="outline" className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Wrong role
  if (!auth.hasRole(user, allowedRoles)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-yellow-100 p-4 rounded-full">
                <AlertTriangle className="h-12 w-12 text-yellow-600" />
              </div>
            </div>
            <CardTitle className="text-yellow-600">Access Denied</CardTitle>
            <CardDescription>
              You don't have permission to access this page. Required role: {allowedRoles.join(" or ")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Your Role:</strong> {user.role || "Not assigned"}
              </p>
              {user.organization && (
                <p className="text-sm text-yellow-800">
                  <strong>Organization:</strong> {user.organization}
                </p>
              )}
            </div>
            <Button onClick={() => router.push("/dashboard")} className="w-full">
              Go to Dashboard
            </Button>
            <Button onClick={() => router.push("/")} variant="outline" className="w-full">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Not verified (for responders)
  if (requireVerification && !auth.isVerified(user)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <Shield className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <CardTitle className="text-blue-600">Verification Required</CardTitle>
            <CardDescription>Your account is pending verification by our admin team</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Status:</strong> Pending Verification
              </p>
              <p className="text-sm text-blue-800">
                <strong>Role:</strong> {user.role}
              </p>
              {user.organization && (
                <p className="text-sm text-blue-800">
                  <strong>Organization:</strong> {user.organization}
                </p>
              )}
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                We're verifying your credentials with your organization. This usually takes 24-48 hours.
              </p>
            </div>
            <Button onClick={() => auth.signOut()} variant="outline" className="w-full">
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // All checks passed
  return <>{children}</>
}
