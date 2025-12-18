"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Shield, Building2, Truck, Users, AlertTriangle } from "lucide-react"
import { useRouter } from "next/navigation"

const responderTypes = [
  { value: "hospital", label: "Hospital Staff", icon: Building2, color: "bg-blue-100 text-blue-800" },
  { value: "ambulance", label: "Ambulance Service", icon: Truck, color: "bg-green-100 text-green-800" },
  { value: "police", label: "Police Officer", icon: Shield, color: "bg-red-100 text-red-800" },
  { value: "fire", label: "Fire Department", icon: AlertTriangle, color: "bg-orange-100 text-orange-800" },
]

export default function ResponderLoginPage() {
  const [credentials, setCredentials] = useState({
    responderId: "",
    responderType: "",
    organizationCode: "",
    pin: "",
  })
  const [isVerifying, setIsVerifying] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    setIsVerifying(true)

    // Simulate API call for responder verification
    setTimeout(() => {
      if (credentials.responderId && credentials.responderType) {
        // Store responder session
        localStorage.setItem(
          "responder_session",
          JSON.stringify({
            id: credentials.responderId,
            type: credentials.responderType,
            verified: true,
            loginTime: new Date().toISOString(),
          }),
        )
        router.push("/responder")
      }
      setIsVerifying(false)
    }, 2000)
  }

  const selectedResponderType = responderTypes.find((t) => t.value === credentials.responderType)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <Shield className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Responder Access</h1>
          <p className="text-gray-600">Secure login for authorized emergency personnel</p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle>Authentication Required</CardTitle>
            <CardDescription>Only verified emergency responders can access victim information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Responder Type Selection */}
            <div className="space-y-2">
              <Label htmlFor="responderType">Responder Type *</Label>
              <Select
                value={credentials.responderType}
                onValueChange={(value) => setCredentials((prev) => ({ ...prev, responderType: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  {responderTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <type.icon className="h-4 w-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Responder ID */}
            <div className="space-y-2">
              <Label htmlFor="responderId">Responder ID *</Label>
              <Input
                id="responderId"
                value={credentials.responderId}
                onChange={(e) => setCredentials((prev) => ({ ...prev, responderId: e.target.value }))}
                placeholder="e.g., HOSP001, AMB123, POL456"
              />
            </div>

            {/* Organization Code */}
            <div className="space-y-2">
              <Label htmlFor="organizationCode">Organization Code *</Label>
              <Input
                id="organizationCode"
                value={credentials.organizationCode}
                onChange={(e) => setCredentials((prev) => ({ ...prev, organizationCode: e.target.value }))}
                placeholder="e.g., AIIMS-DEL, FORTIS-BLR"
              />
            </div>

            {/* PIN */}
            <div className="space-y-2">
              <Label htmlFor="pin">Security PIN *</Label>
              <Input
                id="pin"
                type="password"
                maxLength={6}
                value={credentials.pin}
                onChange={(e) => setCredentials((prev) => ({ ...prev, pin: e.target.value }))}
                placeholder="Enter your 6-digit PIN"
              />
            </div>

            {/* Verification Status */}
            {credentials.responderType && selectedResponderType && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <selectedResponderType.icon className="h-5 w-5" />
                  <span className="font-medium">{selectedResponderType.label}</span>
                </div>
                <Badge className={selectedResponderType.color}>Verification Required</Badge>
              </div>
            )}

            <Button
              onClick={handleLogin}
              disabled={
                !credentials.responderId ||
                !credentials.responderType ||
                !credentials.organizationCode ||
                !credentials.pin ||
                isVerifying
              }
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {isVerifying ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Verifying Credentials...
                </div>
              ) : (
                "Verify & Access"
              )}
            </Button>

            {/* Demo Access */}
            <div className="border-t pt-4">
              <p className="text-sm text-gray-600 text-center mb-2">For Demo Purposes:</p>
              <Button variant="outline" onClick={() => router.push("/responder")} className="w-full">
                <Users className="h-4 w-4 mr-2" />
                Use Demo Access
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-yellow-800">Security Notice</p>
              <p className="text-xs text-yellow-700 mt-1">
                All access attempts are logged. Unauthorized access to emergency medical data is a criminal offense.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
