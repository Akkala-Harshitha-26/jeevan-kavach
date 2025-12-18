"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { QRCodeSVG } from "qrcode.react"
import { Download, Eye, Shield, Users, Settings, Info } from "lucide-react"

interface DynamicQRGeneratorProps {
  userHash: string
  userData: any
}

type QRType = "public" | "responder" | "admin"

interface QRConfig {
  type: QRType
  autoSOS: boolean
  silentAlert: boolean
  policeNotify: boolean
  language: string
  accessLevel: "basic" | "medical" | "full"
}

export default function DynamicQRGenerator({ userHash, userData }: DynamicQRGeneratorProps) {
  const [qrConfig, setQRConfig] = useState<QRConfig>({
    type: "public",
    autoSOS: true,
    silentAlert: false,
    policeNotify: false,
    language: "en",
    accessLevel: "basic",
  })

  const generateQRUrl = () => {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://your-domain.com"
    const params = new URLSearchParams({
      type: qrConfig.type,
      autoSOS: qrConfig.autoSOS.toString(),
      silent: qrConfig.silentAlert.toString(),
      police: qrConfig.policeNotify.toString(),
      lang: qrConfig.language,
      access: qrConfig.accessLevel,
    })

    return `${baseUrl}/scan/${userHash}?${params.toString()}`
  }

  const getQRTypeInfo = (type: QRType) => {
    switch (type) {
      case "public":
        return {
          title: "Public QR Code",
          description: "Shows basic emergency info (blood group, allergies)",
          icon: <Eye className="h-4 w-4" />,
          color: "bg-blue-100 text-blue-800",
          access: ["Name", "Blood Group", "Critical Allergies", "Emergency Contacts"],
        }
      case "responder":
        return {
          title: "Responder QR Code",
          description: "Full medical access for emergency responders",
          icon: <Shield className="h-4 w-4" />,
          color: "bg-green-100 text-green-800",
          access: [
            "Full Medical History",
            "All Medications",
            "Detailed Conditions",
            "Doctor Contacts",
            "Insurance Info",
          ],
        }
      case "admin":
        return {
          title: "Admin QR Code",
          description: "Complete access including logs and analytics",
          icon: <Settings className="h-4 w-4" />,
          color: "bg-purple-100 text-purple-800",
          access: ["All Medical Data", "Scan Logs", "Export Capabilities", "Analytics Dashboard", "System Settings"],
        }
    }
  }

  const downloadQR = () => {
    const svg = document.getElementById("qr-code-svg")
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
        downloadLink.download = `jeevan-kavach-${qrConfig.type}-qr.png`
        downloadLink.href = pngFile
        downloadLink.click()
      }

      img.src = "data:image/svg+xml;base64," + btoa(svgData)
    }
  }

  const qrTypeInfo = getQRTypeInfo(qrConfig.type)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* QR Type Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            QR Code Configuration
          </CardTitle>
          <CardDescription>Configure your QR code based on intended use and security requirements</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(["public", "responder", "admin"] as QRType[]).map((type) => {
              const info = getQRTypeInfo(type)
              return (
                <Card
                  key={type}
                  className={`cursor-pointer transition-all ${
                    qrConfig.type === type ? "ring-2 ring-blue-500" : "hover:shadow-md"
                  }`}
                  onClick={() => setQRConfig({ ...qrConfig, type })}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      {info.icon}
                      <h3 className="font-medium">{info.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{info.description}</p>
                    <Badge className={info.color}>{type.toUpperCase()}</Badge>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Advanced Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t">
            <div className="space-y-4">
              <h4 className="font-medium flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Emergency Settings
              </h4>

              <div className="flex items-center justify-between">
                <Label htmlFor="auto-sos" className="text-sm">
                  Auto-SOS on Scan
                  <p className="text-xs text-gray-500">Automatically send emergency alerts</p>
                </Label>
                <Switch
                  id="auto-sos"
                  checked={qrConfig.autoSOS}
                  onCheckedChange={(checked) => setQRConfig({ ...qrConfig, autoSOS: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="silent-alert" className="text-sm">
                  Silent Alert Mode
                  <p className="text-xs text-gray-500">No sound for critical conditions</p>
                </Label>
                <Switch
                  id="silent-alert"
                  checked={qrConfig.silentAlert}
                  onCheckedChange={(checked) => setQRConfig({ ...qrConfig, silentAlert: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="police-notify" className="text-sm">
                  Auto-Notify Police
                  <p className="text-xs text-gray-500">For critical injuries</p>
                </Label>
                <Switch
                  id="police-notify"
                  checked={qrConfig.policeNotify}
                  onCheckedChange={(checked) => setQRConfig({ ...qrConfig, policeNotify: checked })}
                />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium flex items-center gap-2">
                <Users className="h-4 w-4" />
                Display Settings
              </h4>

              <div>
                <Label htmlFor="language" className="text-sm">
                  Default Language
                </Label>
                <Select
                  value={qrConfig.language}
                  onValueChange={(value) => setQRConfig({ ...qrConfig, language: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                    <SelectItem value="te">తెలుగు (Telugu)</SelectItem>
                    <SelectItem value="ta">தமிழ் (Tamil)</SelectItem>
                    <SelectItem value="bn">বাংলা (Bengali)</SelectItem>
                    <SelectItem value="mr">मराठी (Marathi)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="access-level" className="text-sm">
                  Access Level
                </Label>
                <Select
                  value={qrConfig.accessLevel}
                  onValueChange={(value: "basic" | "medical" | "full") =>
                    setQRConfig({ ...qrConfig, accessLevel: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic Info Only</SelectItem>
                    <SelectItem value="medical">Medical Details</SelectItem>
                    <SelectItem value="full">Complete Access</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* QR Code Display */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {qrTypeInfo.icon}
              {qrTypeInfo.title}
            </CardTitle>
            <CardDescription>{qrTypeInfo.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center p-6 bg-white rounded-lg border">
              <QRCodeSVG id="qr-code-svg" value={generateQRUrl()} size={200} level="H" includeMargin={true} />
            </div>

            <div className="flex gap-2">
              <Button onClick={downloadQR} className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Download PNG
              </Button>
              <Button variant="outline" onClick={() => navigator.clipboard.writeText(generateQRUrl())}>
                Copy URL
              </Button>
            </div>

            <div className="text-xs text-gray-500 break-all bg-gray-50 p-2 rounded">{generateQRUrl()}</div>
          </CardContent>
        </Card>

        {/* Access Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Access Information
            </CardTitle>
            <CardDescription>What information will be accessible with this QR code</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Badge className={qrTypeInfo.color}>{qrConfig.type.toUpperCase()} ACCESS</Badge>

              <div>
                <h4 className="font-medium text-sm mb-2">Available Information:</h4>
                <ul className="space-y-1">
                  {qrTypeInfo.access.map((item, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium text-sm mb-2">Emergency Features:</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Auto-SOS Alert</span>
                    <Badge variant={qrConfig.autoSOS ? "default" : "secondary"}>
                      {qrConfig.autoSOS ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Silent Mode</span>
                    <Badge variant={qrConfig.silentAlert ? "default" : "secondary"}>
                      {qrConfig.silentAlert ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Police Notification</span>
                    <Badge variant={qrConfig.policeNotify ? "default" : "secondary"}>
                      {qrConfig.policeNotify ? "Enabled" : "Disabled"}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
