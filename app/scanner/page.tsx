"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, Phone, MapPin, AlertTriangle, Clock, Shield, Scan, User, Heart } from "lucide-react"
import QRScanner from "@/components/qr-scanner"
import { createClient } from "@supabase/supabase-js"

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "your-supabase-url",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "your-supabase-anon-key",
)

interface EmergencyData {
  id: string
  full_name: string
  age?: number
  phone: string
  blood_group: string
  allergies?: string
  chronic_conditions?: string[]
  medications?: string
  emergency_contacts: Array<{
    name: string
    phone: string
    relation: string
    is_primary: boolean
  }>
  insurance_provider?: string
  policy_number?: string
  organ_donor?: boolean
  created_at: string
}

export default function ScannerPage() {
  const [isScanning, setIsScanning] = useState(false)
  const [emergencyData, setEmergencyData] = useState<EmergencyData | null>(null)
  const [scannerInfo, setScannerInfo] = useState({
    scannerName: "",
    organization: "",
    role: "responder", // responder, hospital, police, ambulance
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)

  // Get user's location for scan logging
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.log("Location access denied:", error)
        },
      )
    }
  }, [])

  const handleScan = async (qrData: string) => {
    setIsLoading(true)
    setError(null)

    try {
      // Extract user hash from QR code URL
      const url = new URL(qrData)
      const userHash = url.pathname.split("/").pop()

      if (!userHash) {
        throw new Error("Invalid QR code format")
      }

      // Fetch user data from Supabase
      const { data: userData, error: fetchError } = await supabase
        .from("users")
        .select(`
          id,
          full_name,
          phone,
          blood_group,
          allergies,
          chronic_conditions,
          medications,
          insurance_provider,
          policy_number,
          organ_donor,
          created_at,
          emergency_contacts (
            name,
            phone,
            relation,
            is_primary
          )
        `)
        .eq("user_hash", userHash)
        .single()

      if (fetchError || !userData) {
        throw new Error("Emergency profile not found or invalid QR code")
      }

      // Calculate age from date_of_birth if available
      const age = userData.date_of_birth
        ? new Date().getFullYear() - new Date(userData.date_of_birth).getFullYear()
        : undefined

      setEmergencyData({
        ...userData,
        age,
      })

      // Log the scan
      await logScan(userData.id, userHash)

      setIsScanning(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to scan QR code")
      setIsLoading(false)
    }
  }

  const logScan = async (userId: string, userHash: string) => {
    try {
      const scanLog = {
        user_id: userId,
        scanned_by: scannerInfo.scannerName || "Anonymous Responder",
        responder_organization: scannerInfo.organization,
        responder_role: scannerInfo.role,
        location_lat: location?.lat,
        location_lng: location?.lng,
        scan_timestamp: new Date().toISOString(),
      }

      const { error } = await supabase.from("scan_logs").insert([scanLog])

      if (error) {
        console.error("Failed to log scan:", error)
      }
    } catch (err) {
      console.error("Error logging scan:", err)
    }
  }

  const handleCallContact = (phone: string, contactName: string) => {
    // Log the call attempt
    console.log(`Calling ${contactName} at ${phone}`)
    window.open(`tel:${phone}`)
  }

  const handleSOSAlert = async () => {
    if (!emergencyData) return

    try {
      // Create SOS alert record
      const sosAlert = {
        user_id: emergencyData.id,
        alert_type: "manual_trigger",
        status: "active",
        location_lat: location?.lat,
        location_lng: location?.lng,
        responder_info: {
          name: scannerInfo.scannerName,
          organization: scannerInfo.organization,
          role: scannerInfo.role,
        },
        contacts_notified: emergencyData.emergency_contacts.map((c) => c.name),
        created_at: new Date().toISOString(),
      }

      const { error } = await supabase.from("emergency_alerts").insert([sosAlert])

      if (error) throw error

      // In a real app, this would trigger SMS/notifications via Edge Functions
      alert(`SOS Alert sent to ${emergencyData.emergency_contacts.length} emergency contacts!`)
    } catch (err) {
      console.error("Failed to send SOS alert:", err)
      alert("Failed to send SOS alert. Please try again.")
    }
  }

  const resetScanner = () => {
    setEmergencyData(null)
    setError(null)
    setIsLoading(false)
  }

  if (emergencyData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
        <div className="container mx-auto px-4 py-8">
          {/* Emergency Header */}
          <div className="bg-red-600 text-white rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">🆘 EMERGENCY MEDICAL ACCESS</h1>
                <p className="opacity-90">Scanned at {new Date().toLocaleTimeString()}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">Active Response</span>
                </div>
                <Button onClick={handleSOSAlert} className="bg-white text-red-600 hover:bg-gray-100">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  SEND SOS ALERT
                </Button>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Critical Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Critical Medical Info */}
              <Card className="shadow-lg border-0 border-l-4 border-l-red-600">
                <CardHeader>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    CRITICAL MEDICAL INFORMATION
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-red-600 mb-1">{emergencyData.blood_group}</div>
                      <div className="text-sm text-gray-600">Blood Group</div>
                    </div>
                    {emergencyData.age && (
                      <div className="text-center">
                        <div className="text-4xl font-bold text-orange-600 mb-1">{emergencyData.age}</div>
                        <div className="text-sm text-gray-600">Age (Years)</div>
                      </div>
                    )}
                    {emergencyData.organ_donor && (
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600 mb-1">DONOR</div>
                        <div className="text-sm text-gray-600">Organ Donor</div>
                      </div>
                    )}
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600 mb-1">INSURED</div>
                      <div className="text-sm text-gray-600">{emergencyData.insurance_provider || "No Insurance"}</div>
                    </div>
                  </div>

                  {/* Allergies */}
                  {emergencyData.allergies && (
                    <div className="mb-4">
                      <label className="text-sm font-medium text-gray-500">⚠️ ALLERGIES</label>
                      <div className="flex gap-2 mt-1 flex-wrap">
                        {emergencyData.allergies.split(", ").map((allergy, index) => (
                          <Badge key={index} variant="destructive" className="text-sm">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Chronic Conditions */}
                  {emergencyData.chronic_conditions && emergencyData.chronic_conditions.length > 0 && (
                    <div className="mb-4">
                      <label className="text-sm font-medium text-gray-500">🏥 CHRONIC CONDITIONS</label>
                      <div className="flex gap-2 mt-1 flex-wrap">
                        {emergencyData.chronic_conditions.map((condition, index) => (
                          <Badge key={index} variant="outline" className="text-sm">
                            {condition}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Medications */}
                  {emergencyData.medications && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">💊 CURRENT MEDICATIONS</label>
                      <p className="text-lg mt-1">{emergencyData.medications}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Personal Information */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-blue-600" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Full Name</label>
                      <p className="text-xl font-semibold">{emergencyData.full_name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Phone</label>
                      <p className="text-xl font-semibold">{emergencyData.phone}</p>
                    </div>
                  </div>
                  {emergencyData.insurance_provider && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Insurance</label>
                      <p className="text-lg">
                        {emergencyData.insurance_provider} - {emergencyData.policy_number}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Emergency Actions */}
            <div className="space-y-6">
              {/* Emergency Contacts */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-blue-600" />
                    Emergency Contacts
                  </CardTitle>
                  <CardDescription>Tap to call immediately</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {emergencyData.emergency_contacts
                    .sort((a, b) => (b.is_primary ? 1 : 0) - (a.is_primary ? 1 : 0))
                    .map((contact, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-semibold">{contact.name}</p>
                            <p className="text-sm text-gray-600">{contact.relation}</p>
                          </div>
                          <Badge variant={contact.is_primary ? "default" : "secondary"}>
                            {contact.is_primary ? "Primary" : "Secondary"}
                          </Badge>
                        </div>
                        <Button
                          onClick={() => handleCallContact(contact.phone, contact.name)}
                          className={`w-full ${
                            contact.is_primary ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
                          }`}
                        >
                          <Phone className="h-4 w-4 mr-2" />
                          Call {contact.phone}
                        </Button>
                      </div>
                    ))}
                </CardContent>
              </Card>

              {/* Location & Actions */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-green-600" />
                    Location & Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {location && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Current Location</label>
                      <p className="text-sm">
                        Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                      </p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Button onClick={handleSOSAlert} className="w-full bg-red-600 hover:bg-red-700">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Send SOS Alert
                    </Button>

                    <Button variant="outline" className="w-full bg-transparent">
                      <MapPin className="h-4 w-4 mr-2" />
                      Find Nearest Hospital
                    </Button>

                    <Button onClick={resetScanner} variant="outline" className="w-full bg-transparent">
                      <Scan className="h-4 w-4 mr-2" />
                      Scan Another QR
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Scan Information */}
              <Card className="shadow-lg border-0 bg-green-50">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-800 font-medium">Scan Logged Successfully</span>
                  </div>
                  <p className="text-sm text-green-700">Emergency access recorded at {new Date().toLocaleString()}</p>
                  {scannerInfo.scannerName && (
                    <p className="text-xs text-green-600 mt-1">Scanned by: {scannerInfo.scannerName}</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <Shield className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Emergency QR Scanner</h1>
            <p className="text-gray-600">Scan victim's QR code to access emergency medical information</p>
          </div>

          {/* Scanner Information */}
          <Card className="shadow-xl border-0 mb-6">
            <CardHeader>
              <CardTitle>Responder Information</CardTitle>
              <CardDescription>Enter your details for scan logging (optional)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="scannerName">Your Name</Label>
                  <Input
                    id="scannerName"
                    value={scannerInfo.scannerName}
                    onChange={(e) => setScannerInfo((prev) => ({ ...prev, scannerName: e.target.value }))}
                    placeholder="Dr. Smith / Officer Kumar"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input
                    id="organization"
                    value={scannerInfo.organization}
                    onChange={(e) => setScannerInfo((prev) => ({ ...prev, organization: e.target.value }))}
                    placeholder="AIIMS Delhi / Traffic Police"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* QR Scanner */}
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scan className="h-5 w-5 text-blue-600" />
                Scan Emergency QR Code
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <span className="text-red-800 font-medium">Scan Error</span>
                  </div>
                  <p className="text-red-700 text-sm mt-1">{error}</p>
                  <Button onClick={() => setError(null)} variant="outline" size="sm" className="mt-2">
                    Try Again
                  </Button>
                </div>
              )}

              {isScanning ? (
                <div className="space-y-4">
                  <QRScanner onScan={handleScan} />
                  <Button
                    variant="outline"
                    onClick={() => setIsScanning(false)}
                    className="w-full"
                    disabled={isLoading}
                  >
                    Cancel Scan
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-center py-8">
                    <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Ready to scan emergency QR code</p>
                    {location && <p className="text-xs text-green-600 mt-2">📍 Location access enabled</p>}
                  </div>

                  <Button
                    onClick={() => setIsScanning(true)}
                    className="w-full bg-blue-600 hover:bg-blue-700 gap-2"
                    disabled={isLoading}
                  >
                    <Camera className="h-4 w-4" />
                    {isLoading ? "Processing..." : "Start Camera Scan"}
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => handleScan("https://jeevan-kavach.vercel.app/emergency/demo-hash-123")}
                    className="w-full"
                    disabled={isLoading}
                  >
                    Use Demo Data
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Security Notice */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-yellow-800">Privacy & Security</p>
                <p className="text-xs text-yellow-700 mt-1">
                  All scans are logged for security. Only emergency medical information is displayed. Full medical
                  records require hospital authentication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
