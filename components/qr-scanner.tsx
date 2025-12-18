"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Camera, CameraOff, Flashlight, FlashlightOff } from "lucide-react"

interface QRScannerProps {
  onScan: (data: string) => void
  className?: string
}

export default function QRScanner({ onScan, className = "" }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasFlash, setHasFlash] = useState(false)
  const [flashOn, setFlashOn] = useState(false)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    startCamera()
    return () => {
      stopCamera()
    }
  }, [])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })

      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsScanning(true)
        setError(null)

        // Check if device has flash
        const track = stream.getVideoTracks()[0]
        const capabilities = track.getCapabilities()
        setHasFlash("torch" in capabilities)
      }
    } catch (err) {
      setError("Camera access denied or not available")
      console.error("Camera error:", err)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setIsScanning(false)
  }

  const toggleFlash = async () => {
    if (streamRef.current && hasFlash) {
      const track = streamRef.current.getVideoTracks()[0]
      try {
        await track.applyConstraints({
          advanced: [{ torch: !flashOn }],
        })
        setFlashOn(!flashOn)
      } catch (err) {
        console.error("Flash toggle error:", err)
      }
    }
  }

  const handleScanClick = () => {
    // In a real implementation, you would use a QR code scanning library like jsQR
    // For demo purposes, we'll simulate a scan
    onScan("https://jeevan-kavach.vercel.app/emergency/demo-hash-123")
  }

  if (error) {
    return (
      <div className={`text-center p-8 ${className}`}>
        <CameraOff className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <p className="text-red-600 mb-4">{error}</p>
        <div className="space-y-2">
          <Button onClick={startCamera} variant="outline">
            <Camera className="h-4 w-4 mr-2" />
            Retry Camera Access
          </Button>
          <Button onClick={handleScanClick} variant="outline">
            Use Demo Scan
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative ${className}`}>
      <video ref={videoRef} autoPlay playsInline muted className="w-full h-64 object-cover rounded-lg bg-black" />
      <canvas ref={canvasRef} className="hidden" />

      {/* Scanning overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="border-2 border-white w-48 h-48 rounded-lg opacity-50">
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-white"></div>
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-white"></div>
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-white"></div>
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-white"></div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {hasFlash && (
          <Button
            onClick={toggleFlash}
            variant="secondary"
            size="sm"
            className="bg-black/50 text-white hover:bg-black/70"
          >
            {flashOn ? <FlashlightOff className="h-4 w-4" /> : <Flashlight className="h-4 w-4" />}
          </Button>
        )}

        <Button onClick={handleScanClick} className="bg-white text-black hover:bg-gray-100">
          <Camera className="h-4 w-4 mr-2" />
          Scan QR Code
        </Button>
      </div>

      {/* Instructions */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded text-sm">
        Position QR code within the frame
      </div>
    </div>
  )
}
