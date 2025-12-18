"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { QrCode, Copy, ExternalLink } from "lucide-react"
import QRCodeGenerator from "@/components/qr-code-generator"

export default function QRDemoGenerator() {
  const [userName, setUserName] = useState("Rahul Sharma")
  const [userId, setUserId] = useState("demo-user-123")
  const [qrUrl, setQrUrl] = useState("")

  const generateQR = () => {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://jeevan-kavach.vercel.app"
    const generatedUrl = `${baseUrl}/scan/demo-hash-${userId}`
    setQrUrl(generatedUrl)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(qrUrl)
    alert("QR URL copied to clipboard!")
  }

  const openInNewTab = () => {
    window.open(qrUrl, "_blank")
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5 text-blue-600" />
          QR Code Generator
        </CardTitle>
        <CardDescription>Generate emergency QR codes for testing</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="userName">User Name</Label>
          <Input
            id="userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter user name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="userId">User ID</Label>
          <Input
            id="userId"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter unique user ID"
          />
        </div>

        <Button onClick={generateQR} className="w-full">
          Generate QR Code
        </Button>

        {qrUrl && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <QRCodeGenerator value={qrUrl} size={200} includeMargin={true} />
            </div>

            <div className="space-y-2">
              <Label>Generated URL:</Label>
              <div className="flex gap-2">
                <Input value={qrUrl} readOnly className="text-xs" />
                <Button size="sm" variant="outline" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={openInNewTab}>
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">Scan this QR code or click the link to test the emergency system</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
