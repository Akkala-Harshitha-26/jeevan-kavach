"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, Phone, MapPin, AlertTriangle, Clock, Shield, Scan } from "lucide-react"
import QRScanner from "@/components/qr-scanner"
import SOSAlertSystem from "@/components/sos-alert-system"

// Mock emergency data - in real app, this would come from scanning QR
const emergencyData = {
  id: "user_123",
  fullName: "Rahul Sharma",
  age: 34,
  phone: "+91 9876543210",
  bloodGroup: "O+",
  allergies: "Penicillin, Shellfish",
  medicalConditions: "Type 2 Diabetes",
  medications: "Metformin 500mg twice daily",
  emergencyContact1: {
    name: "Priya Sharma",
    phone: "+91 9876543211",
    relation: "Spouse",
  },
  emergencyContact2: {
    name: "Dr. Amit Kumar",
    phone: "+91 9876543212",
    relation: "Family Doctor",
  },
  insuranceProvider: "HDFC ERGO",
  policyNumber: "POL123456789",
  location: {
    lat: 28.6139,
    lng: 77.209,
    address: "Connaught Place, New Delhi",
  },
  scannedAt: new Date().toISOString(),
}

export default function ResponderPage() {
  const [isScanning, setIsScanning] = useState(false)
  const [scannedData, setScannedData] = useState<typeof emergencyData | null>(null)
  const [responderAuth, setResponderAuth] = useState("")

  const handleScan = (data: string) => {
    // In real app, this would validate the QR and fetch data from Supabase
    console.log("Scanned QR:", data)
    setScannedData(emergencyData)
    setIsScanning(false)
  }

  const handleSOSAlert = () => {
    // In real app, this would trigger SMS/notifications
    alert("SOS Alert sent to emergency contacts and nearest hospitals!")
  }

  const handleCallContact = (phone: string) => {
    window.open(`tel:${phone}`)
  }

  if (!scannedData) {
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Emergency Responder Portal</h1>
              <p className="text-gray-600">Scan QR code to access victim's emergency information</p>
            </div>

            {/* Responder Authentication */}
            <Card className="shadow-xl border-0 mb-6">
              <CardHeader>
                <CardTitle>Responder Authentication</CardTitle>
                <CardDescription>Enter your responder ID to access emergency information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="responderAuth">Responder ID / Hospital Code</Label>
                  <Input
                    id="responderAuth"
                    value={responderAuth}
                    onChange={(e) => setResponderAuth(e.target.value)}
                    placeholder="Enter your authorized responder ID"
                  />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700" disabled={!responderAuth}>
                  Verify Identity
                </Button>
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
                {isScanning ? (
                  <div className="space-y-4">
                    <QRScanner onScan={handleScan} />
                    <Button variant="outline" onClick={() => setIsScanning(false)} className="w-full">
                      Cancel Scan
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-center py-8">
                      <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Ready to scan emergency QR code</p>
                    </div>
                    <Button onClick={() => setIsScanning(true)} className="w-full bg-blue-600 hover:bg-blue-700 gap-2">
                      <Camera className="h-4 w-4" />
                      Start Camera Scan
                    </Button>
                    <Button variant="outline" onClick={() => handleScan("demo")} className="w-full">
                      Use Demo Data
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      <div className="container mx-auto px-4 py-8">
        {/* Emergency Header */}
        <div className="bg-red-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">EMERGENCY RESPONSE ACTIVE</h1>
              <p className="opacity-90">Victim information accessed at {new Date().toLocaleTimeString()}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4" />
                <span className="text-sm">Response Time: 00:02:34</span>
              </div>
              <Button onClick={handleSOSAlert} className="bg-white text-red-600 hover:bg-gray-100">
                <AlertTriangle className="h-4 w-4 mr-2" />
                TRIGGER SOS
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Victim Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Critical Info */}
            <Card className="shadow-lg border-0 border-l-4 border-l-red-600">
              <CardHeader>
                <CardTitle className="text-red-600">CRITICAL INFORMATION</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600 mb-1">{scannedData.bloodGroup}</div>
                    <div className="text-sm text-gray-600">Blood Group</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-1">{scannedData.age}</div>
                    <div className="text-sm text-gray-600">Age (Years)</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600 mb-1">Type 2</div>
                    <div className="text-sm text-gray-600">Diabetes</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Details */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Full Name</label>
                    <p className="text-xl font-semibold">{scannedData.fullName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Phone</label>
                    <p className="text-xl font-semibold">{scannedData.phone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Medical Information */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  Medical Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Known Allergies</label>
                  <div className="flex gap-2 mt-1">
                    {scannedData.allergies.split(", ").map((allergy, index) => (
                      <Badge key={index} variant="destructive">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Medical Conditions</label>
                  <p className="text-lg">{scannedData.medicalConditions}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Current Medications</label>
                  <p className="text-lg">{scannedData.medications}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Insurance</label>
                  <p className="text-lg">
                    {scannedData.insuranceProvider} - {scannedData.policyNumber}
                  </p>
                </div>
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
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold">{scannedData.emergencyContact1.name}</p>
                      <p className="text-sm text-gray-600">{scannedData.emergencyContact1.relation}</p>
                    </div>
                    <Badge>Primary</Badge>
                  </div>
                  <Button
                    onClick={() => handleCallContact(scannedData.emergencyContact1.phone)}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call {scannedData.emergencyContact1.phone}
                  </Button>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold">{scannedData.emergencyContact2.name}</p>
                      <p className="text-sm text-gray-600">{scannedData.emergencyContact2.relation}</p>
                    </div>
                    <Badge variant="secondary">Secondary</Badge>
                  </div>
                  <Button
                    onClick={() => handleCallContact(scannedData.emergencyContact2.phone)}
                    variant="outline"
                    className="w-full"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call {scannedData.emergencyContact2.phone}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Location */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-green-600" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">Current Location</p>
                <p className="font-semibold mb-4">{scannedData.location.address}</p>
                <Button variant="outline" className="w-full bg-transparent">
                  <MapPin className="h-4 w-4 mr-2" />
                  Open in Maps
                </Button>
              </CardContent>
            </Card>

            {/* Replace the existing Quick Actions card with the enhanced SOS system */}
            <SOSAlertSystem
              userData={{
                fullName: scannedData.fullName,
                phone: scannedData.phone,
                emergencyContact1: scannedData.emergencyContact1,
                emergencyContact2: scannedData.emergencyContact2,
                location: scannedData.location,
              }}
              onAlertSent={() => {
                console.log("SOS Alert sent successfully!")
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
