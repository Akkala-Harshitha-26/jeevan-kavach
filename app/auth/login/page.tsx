"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, Hospital, Users, AlertTriangle, ArrowLeft, Eye, EyeOff } from "lucide-react"
import { auth, type UserRole } from "@/lib/auth"
import Link from "next/link"

const roleConfig = {
  victim: {
    label: "Victim/User",
    icon: Users,
    color: "bg-green-100 text-green-800",
    description: "Register your emergency profile",
  },
  responder: {
    label: "Emergency Responder",
    icon: Shield,
    color: "bg-blue-100 text-blue-800",
    description: "Access emergency information",
  },
  hospital: {
    label: "Hospital Staff",
    icon: Hospital,
    color: "bg-purple-100 text-purple-800",
    description: "Medical professional access",
  },
  admin: {
    label: "System Administrator",
    icon: AlertTriangle,
    color: "bg-red-100 text-red-800",
    description: "Full system management",
  },
}

export default function LoginPage() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    role: "" as UserRole | "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!credentials.email || !credentials.password) {
      setError("Please fill in all fields")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const { data, error: loginError } = await auth.signIn(credentials.email, credentials.password)

      if (loginError) {
        setError(loginError.message)
        return
      }

      if (data.user) {
        const user = await auth.getCurrentUser()

        // Redirect based on role
        switch (user?.role) {
          case "victim":
            router.push("/dashboard")
            break
          case "responder":
            router.push("/scanner")
            break
          case "hospital":
            router.push("/admin/scans")
            break
          case "admin":
            router.push("/admin")
            break
          default:
            router.push("/dashboard")
        }
      }
    } catch (err) {
      setError("Login failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <Shield className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sign In to JeevanKavach</h1>
          <p className="text-gray-600">Access your emergency profile or responder dashboard</p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>Sign in to your account to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <span className="text-red-800 font-medium">Login Failed</span>
                  </div>
                  <p className="text-red-700 text-sm mt-1">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={credentials.email}
                  onChange={(e) => setCredentials((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={credentials.password}
                    onChange={(e) => setCredentials((prev) => ({ ...prev, password: e.target.value }))}
                    placeholder="Enter your password"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full bg-blue-600 hover:bg-blue-700">
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Signing In...
                  </div>
                ) : (
                  "Sign In"
                )}
              </Button>

              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account?{" "}
                  <Link href="/auth/register" className="text-blue-600 hover:text-blue-700 font-medium">
                    Sign up here
                  </Link>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Demo Accounts */}
        <Card className="mt-6 shadow-lg border-0 bg-gray-50">
          <CardHeader>
            <CardTitle className="text-sm">Demo Accounts</CardTitle>
            <CardDescription className="text-xs">For testing purposes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(roleConfig).map(([role, config]) => (
              <div key={role} className="flex items-center justify-between p-2 bg-white rounded border">
                <div className="flex items-center gap-2">
                  <config.icon className="h-4 w-4" />
                  <div>
                    <p className="text-sm font-medium">{config.label}</p>
                    <p className="text-xs text-gray-500">{config.description}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCredentials({
                      email: `demo-${role}@jeevan-kavach.com`,
                      password: "demo123",
                      role: role as UserRole,
                    })
                  }
                >
                  Use Demo
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
