import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, QrCode, Phone, MapPin, Users, Activity } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-red-100 p-4 rounded-full">
              <Shield className="h-12 w-12 text-red-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Jeevan<span className="text-red-600">Kavach</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Real-Time Emergency Identity App for Accident Victims. Your digital armor that saves lives when every second
            counts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-red-600 hover:bg-red-700">
              <Link href="/register">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/responder">I'm a Responder</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/qr-generator">Generate QR Code</Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <QrCode className="h-8 w-8 text-red-600 mb-2" />
              <CardTitle>Instant QR Access</CardTitle>
              <CardDescription>
                Secure QR codes on helmets, wallets, or lock screens for immediate medical info access
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <Phone className="h-8 w-8 text-red-600 mb-2" />
              <CardTitle>SOS Alerts</CardTitle>
              <CardDescription>
                Instant SMS notifications to emergency contacts and nearest hospitals with GPS location
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <MapPin className="h-8 w-8 text-red-600 mb-2" />
              <CardTitle>Real-time Location</CardTitle>
              <CardDescription>
                GPS tracking and routing to connect victims with the nearest medical facilities
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <Users className="h-8 w-8 text-red-600 mb-2" />
              <CardTitle>Responder Network</CardTitle>
              <CardDescription>
                Authorized access for hospitals, ambulances, and emergency personnel only
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <Activity className="h-8 w-8 text-red-600 mb-2" />
              <CardTitle>Health Integration</CardTitle>
              <CardDescription>
                Sync with ABHA and government health records for comprehensive medical history
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <Shield className="h-8 w-8 text-red-600 mb-2" />
              <CardTitle>Privacy First</CardTitle>
              <CardDescription>
                Encrypted data with role-based access ensuring your information stays secure
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8">Making a Difference</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-red-600">10,000+</div>
              <div className="text-gray-600">Lives Protected</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600">500+</div>
              <div className="text-gray-600">Partner Hospitals</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600">24/7</div>
              <div className="text-gray-600">Emergency Response</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600">99.9%</div>
              <div className="text-gray-600">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
