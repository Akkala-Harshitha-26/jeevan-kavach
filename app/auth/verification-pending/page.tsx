"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Clock, CheckCircle, Mail, Phone } from "lucide-react"
import Link from "next/link"

export default function VerificationPendingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <Clock className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Verification Pending</h1>
          <p className="text-gray-600">Your account is being reviewed by our team</p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              Account Under Review
            </CardTitle>
            <CardDescription>
              We're verifying your credentials to ensure secure access to emergency medical data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-900">Account Created</p>
                  <p className="text-sm text-blue-700">Your registration has been submitted successfully</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="font-medium text-yellow-900">Verification in Progress</p>
                  <p className="text-sm text-yellow-700">
                    Our team is reviewing your credentials and organization details
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="h-5 w-5 text-gray-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Email Notification</p>
                  <p className="text-sm text-gray-700">You'll receive an email once your account is approved</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">What happens next?</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Our admin team verifies your organization and credentials</li>
                <li>• We may contact your organization for confirmation</li>
                <li>• Verification typically takes 24-48 hours</li>
                <li>• You'll receive email notification once approved</li>
              </ul>
            </div>

            <div className="space-y-2">
              <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                <Link href="/">Return to Home</Link>
              </Button>

              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/auth/login">Try Signing In</Link>
              </Button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Need help with verification?</p>
              <div className="flex justify-center gap-4">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Mail className="h-4 w-4" />
                  Email Support
                </Button>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Phone className="h-4 w-4" />
                  Call Support
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
