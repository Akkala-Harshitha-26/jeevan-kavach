"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { QRCodeSVG } from "qrcode.react"
import { Download, Share2, Copy, Check } from "lucide-react"

interface QRGeneratorProps {
  userHash?: string
  userData?: any
}

export default function QRCodeGenerator({ userHash, userData }: QRGeneratorProps) {
  const [formData, setFormData] = useState({
    name: userData?.name || "Rahul Sharma",
    bloodGroup: userData?.bloodGroup || "O+",
    phone: userData?.phone || "+91 9876543210",
    emergencyContact: userData?.emergencyContacts?.[0]?.phone || "+91 9876543211",
  })
  const [copied, setCopied] = useState(false)

  // Generate demo hash if not provided
  const generateDemoHash = () => {
    return `demo-hash-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  const currentHash = userHash || generateDemoHash()
  const qrUrl = `${typeof window !== "undefined" ? window.location.origin : "https://your-domain.com"}/scan/${currentHash}`

  const handleDownload = () => {
    const svg = document.getElementById("qr-code")
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg)
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      const img = new Image()

      img.onload = () => {
        canvas.width = img.width
        canvas.height = img.height
        ctx?.drawImage(img, 0, 0)

        const pngFile = canvas.toDataURL("image/png")
        const downloadLink = document.createElement("a")
        downloadLink.download = `jeevan-kavach-qr-${formData.name.replace(/\s+/g, "-").toLowerCase()}.png`
        downloadLink.href = pngFile
        downloadLink.click()
      }

      img.src = "data:image/svg+xml;base64," + btoa(svgData)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${formData.name} - Emergency Medical QR`,
          text: `Emergency medical information QR code for ${formData.name}`,
          url: qrUrl,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback to copying URL
      handleCopyUrl()
    }
  }

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(qrUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.log("Error copying:", error)
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Form Section */}
      <Card>
        <CardHeader>
          <CardTitle>Emergency QR Generator</CardTitle>
          <CardDescription>Generate a QR code for emergency medical access</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Enter full name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bloodGroup">Blood Group</Label>
            <Select
              value={formData.bloodGroup}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, bloodGroup: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select blood group" />
              </SelectTrigger>
              <SelectContent>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                  <SelectItem key={bg} value={bg}>
                    {bg}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
              placeholder="+91 9876543210"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="emergencyContact">Emergency Contact</Label>
            <Input
              id="emergencyContact"
              value={formData.emergencyContact}
              onChange={(e) => setFormData((prev) => ({ ...prev, emergencyContact: e.target.value }))}
              placeholder="+91 9876543211"
            />
          </div>

          <div className="pt-4 space-y-2">
            <div className="text-sm text-gray-600">QR Code URL:</div>
            <div className="p-2 bg-gray-50 rounded text-xs font-mono break-all">{qrUrl}</div>
          </div>
        </CardContent>
      </Card>

      {/* QR Code Section */}
      <Card>
        <CardHeader>
          <CardTitle>Generated QR Code</CardTitle>
          <CardDescription>Scan this code to access emergency medical information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* QR Code Display */}
          <div className="flex justify-center">
            <div className="p-4 bg-white border-2 border-gray-200 rounded-lg">
              <QRCodeSVG id="qr-code" value={qrUrl} size={200} level="H" includeMargin={true} />
            </div>
          </div>

          {/* User Info Preview */}
          <div className="p-4 bg-gray-50 rounded-lg space-y-2">
            <div className="text-sm font-medium text-gray-700">Emergency Info Preview:</div>
            <div className="space-y-1 text-sm">
              <div>
                <strong>Name:</strong> {formData.name}
              </div>
              <div>
                <strong>Blood Group:</strong>
                <Badge className="ml-2 bg-red-100 text-red-800">{formData.bloodGroup}</Badge>
              </div>
              <div>
                <strong>Phone:</strong> {formData.phone}
              </div>
              <div>
                <strong>Emergency Contact:</strong> {formData.emergencyContact}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <Button onClick={handleDownload} className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Download PNG
            </Button>

            <Button onClick={handleShare} variant="outline" className="w-full bg-transparent">
              <Share2 className="h-4 w-4 mr-2" />
              Share QR Code
            </Button>

            <Button onClick={handleCopyUrl} variant="outline" className="w-full bg-transparent">
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy URL
                </>
              )}
            </Button>
          </div>

          {/* Instructions */}
          <div className="text-xs text-gray-600 space-y-1">
            <div>
              📱 <strong>To test:</strong> Scan with phone camera
            </div>
            <div>
              🚨 <strong>Emergency:</strong> Shows medical info + SOS alerts
            </div>
            <div>
              📍 <strong>Location:</strong> Shares GPS coordinates automatically
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
