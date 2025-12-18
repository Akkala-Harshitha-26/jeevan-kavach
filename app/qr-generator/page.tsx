"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { QrCode, User, Heart, Phone } from "lucide-react"
import QRCodeGenerator from "@/components/qr-code-generator"

export default function QRGeneratorPage() {
  const [formData, setFormData] = useState({
    name: "Rahul Sharma",
    bloodGroup: "O+",
    phone: "+91 9876543210",
  })
  const [userHash, setUserHash] = useState("")
  const [showQR, setShowQR] = useState(false)

  const generateQR = () => {
    // Generate a demo hash for testing
    const demoHash = `demo-hash-${Date.now()}-${Math.random().toString(36).substring(2, 15)}`
    setUserHash(demoHash)
    setShowQR(true)
  }

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">JeevanKavach QR Code Generator</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Generate emergency QR codes for instant access to medical information. Perfect for helmets, ID cards,
              medical bracelets, and emergency situations.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-blue-600" />
                  Emergency Profile Information
                </CardTitle>
                <CardDescription>Enter basic information to generate your emergency QR code</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter full name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="bloodGroup">Blood Group</Label>
                    <Select
                      value={formData.bloodGroup}
                      onValueChange={(value) => setFormData({ ...formData, bloodGroup: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        {bloodGroups.map((group) => (
                          <SelectItem key={group} value={group}>
                            {group}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Enter phone number"
                    />
                  </div>
                </div>

                <Button onClick={generateQR} className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                  <QrCode className="h-5 w-5 mr-2" />
                  Generate Emergency QR Code
                </Button>

                {/* Demo Notice */}
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Demo Mode:</strong> This generates a demo QR code for testing. In production, this would
                    connect to your actual medical profile.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* QR Code Display */}
            <div>
              {showQR ? (
                <QRCodeGenerator userHash={userHash} userName={formData.name} bloodGroup={formData.bloodGroup} />
              ) : (
                <Card className="shadow-lg border-0 h-full">
                  <CardContent className="flex items-center justify-center h-full min-h-[400px]">
                    <div className="text-center text-gray-500">
                      <QrCode className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg font-medium">QR Code Preview</p>
                      <p className="text-sm">Fill the form and click generate to see your QR code</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card className="border-0 bg-red-50">
              <CardContent className="p-6 text-center">
                <Heart className="h-8 w-8 text-red-600 mx-auto mb-3" />
                <h3 className="font-semibold text-red-800 mb-2">Instant Medical Access</h3>
                <p className="text-sm text-red-700">
                  Emergency responders get immediate access to critical medical information
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-blue-50">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-blue-800 mb-2">Emergency Contacts</h3>
                <p className="text-sm text-blue-700">One-tap calling to emergency contacts and automatic SMS alerts</p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-green-50">
              <CardContent className="p-6 text-center">
                <QrCode className="h-8 w-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-green-800 mb-2">No App Required</h3>
                <p className="text-sm text-green-700">
                  Works with any smartphone camera - no special app installation needed
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Test Link */}
          {showQR && (
            <div className="mt-8 text-center">
              <Card className="border-0 bg-gray-50">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3">Test Your QR Code</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Click the link below to see how your emergency page will look:
                  </p>
                  <Button
                    onClick={() => window.open(`/scan/${userHash}`, "_blank")}
                    variant="outline"
                    className="bg-white"
                  >
                    Open Emergency Page
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
