"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, ArrowRight, Shield, User, Heart, Phone } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: "",
    phone: "",
    aadhaar: "",
    dateOfBirth: "",
    gender: "",
    profilePicture: null,

    // Medical Info
    bloodGroup: "",
    allergies: "",
    chronicConditions: [],
    medications: "",
    organDonor: false,
    disabilities: "",

    // Insurance & Documents
    insuranceProvider: "",
    policyNumber: "",
    medicalRecords: null,

    // Emergency Contacts (expanded)
    emergencyContact1Name: "",
    emergencyContact1Phone: "",
    emergencyContact1Relation: "",
    emergencyContact2Name: "",
    emergencyContact2Phone: "",
    emergencyContact2Relation: "",
    emergencyContact3Name: "",
    emergencyContact3Phone: "",
    emergencyContact3Relation: "",

    // Security & Consent
    dataConsent: false,
    emergencyConsent: false,
    pin: "",
    qrLock: "",
  })

  const router = useRouter()

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (step < 4) setStep(step + 1)
  }

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = () => {
    // Here you would typically save to Supabase
    console.log("Registration data:", formData)
    router.push("/dashboard")
  }

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <User className="h-5 w-5 text-red-600" />
              <h3 className="text-lg font-semibold">Personal Information</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+91 9876543210"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="aadhaar">Aadhaar Number (Optional)</Label>
              <Input
                id="aadhaar"
                value={formData.aadhaar}
                onChange={(e) => handleInputChange("aadhaar", e.target.value)}
                placeholder="1234 5678 9012"
                maxLength={12}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth *</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <Heart className="h-5 w-5 text-red-600" />
              <h3 className="text-lg font-semibold">Medical Information</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bloodGroup">Blood Group *</Label>
              <Select value={formData.bloodGroup} onValueChange={(value) => handleInputChange("bloodGroup", value)}>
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

            <div className="space-y-2">
              <Label htmlFor="allergies">Known Allergies</Label>
              <Textarea
                id="allergies"
                value={formData.allergies}
                onChange={(e) => handleInputChange("allergies", e.target.value)}
                placeholder="e.g., Penicillin, Peanuts, Shellfish"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Chronic Conditions</Label>
              <div className="grid grid-cols-2 gap-2">
                {["Diabetes", "Hypertension", "Heart Disease", "Asthma", "Epilepsy", "Kidney Disease"].map(
                  (condition) => (
                    <div key={condition} className="flex items-center space-x-2">
                      <Checkbox
                        id={condition}
                        checked={formData.chronicConditions.includes(condition)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            handleInputChange("chronicConditions", [...formData.chronicConditions, condition])
                          } else {
                            handleInputChange(
                              "chronicConditions",
                              formData.chronicConditions.filter((c) => c !== condition),
                            )
                          }
                        }}
                      />
                      <Label htmlFor={condition} className="text-sm">
                        {condition}
                      </Label>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="organDonor"
                  checked={formData.organDonor}
                  onCheckedChange={(checked) => handleInputChange("organDonor", checked)}
                />
                <Label htmlFor="organDonor">I am an organ donor</Label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="medicalConditions">Medical Conditions</Label>
              <Textarea
                id="medicalConditions"
                value={formData.medicalConditions}
                onChange={(e) => handleInputChange("medicalConditions", e.target.value)}
                placeholder="e.g., Diabetes, Hypertension, Heart Disease"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="medications">Current Medications</Label>
              <Textarea
                id="medications"
                value={formData.medications}
                onChange={(e) => handleInputChange("medications", e.target.value)}
                placeholder="List current medications and dosages"
                rows={3}
              />
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <Phone className="h-5 w-5 text-red-600" />
              <h3 className="text-lg font-semibold">Emergency Contacts</h3>
            </div>

            <div className="border rounded-lg p-4 space-y-4">
              <h4 className="font-medium">Primary Emergency Contact</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact1Name">Name *</Label>
                  <Input
                    id="emergencyContact1Name"
                    value={formData.emergencyContact1Name}
                    onChange={(e) => handleInputChange("emergencyContact1Name", e.target.value)}
                    placeholder="Contact name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact1Relation">Relation *</Label>
                  <Input
                    id="emergencyContact1Relation"
                    value={formData.emergencyContact1Relation}
                    onChange={(e) => handleInputChange("emergencyContact1Relation", e.target.value)}
                    placeholder="e.g., Spouse, Parent"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyContact1Phone">Phone Number *</Label>
                <Input
                  id="emergencyContact1Phone"
                  type="tel"
                  value={formData.emergencyContact1Phone}
                  onChange={(e) => handleInputChange("emergencyContact1Phone", e.target.value)}
                  placeholder="+91 9876543210"
                  required
                />
              </div>
            </div>

            <div className="border rounded-lg p-4 space-y-4">
              <h4 className="font-medium">Secondary Emergency Contact</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact2Name">Name</Label>
                  <Input
                    id="emergencyContact2Name"
                    value={formData.emergencyContact2Name}
                    onChange={(e) => handleInputChange("emergencyContact2Name", e.target.value)}
                    placeholder="Contact name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact2Relation">Relation</Label>
                  <Input
                    id="emergencyContact2Relation"
                    value={formData.emergencyContact2Relation}
                    onChange={(e) => handleInputChange("emergencyContact2Relation", e.target.value)}
                    placeholder="e.g., Sibling, Friend"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyContact2Phone">Phone Number</Label>
                <Input
                  id="emergencyContact2Phone"
                  type="tel"
                  value={formData.emergencyContact2Phone}
                  onChange={(e) => handleInputChange("emergencyContact2Phone", e.target.value)}
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            <div className="border rounded-lg p-4 space-y-4">
              <h4 className="font-medium">Third Emergency Contact (Optional)</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact3Name">Name</Label>
                  <Input
                    id="emergencyContact3Name"
                    value={formData.emergencyContact3Name}
                    onChange={(e) => handleInputChange("emergencyContact3Name", e.target.value)}
                    placeholder="Contact name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact3Relation">Relation</Label>
                  <Input
                    id="emergencyContact3Relation"
                    value={formData.emergencyContact3Relation}
                    onChange={(e) => handleInputChange("emergencyContact3Relation", e.target.value)}
                    placeholder="e.g., Colleague, Doctor"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyContact3Phone">Phone Number</Label>
                <Input
                  id="emergencyContact3Phone"
                  type="tel"
                  value={formData.emergencyContact3Phone}
                  onChange={(e) => handleInputChange("emergencyContact3Phone", e.target.value)}
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            <div className="border rounded-lg p-4 space-y-4">
              <h4 className="font-medium">Insurance Information (Optional)</h4>
              <div className="space-y-2">
                <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                <Input
                  id="insuranceProvider"
                  value={formData.insuranceProvider}
                  onChange={(e) => handleInputChange("insuranceProvider", e.target.value)}
                  placeholder="e.g., HDFC ERGO, ICICI Lombard"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="policyNumber">Policy Number</Label>
                <Input
                  id="policyNumber"
                  value={formData.policyNumber}
                  onChange={(e) => handleInputChange("policyNumber", e.target.value)}
                  placeholder="Policy number"
                />
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="h-5 w-5 text-red-600" />
              <h3 className="text-lg font-semibold">Privacy & Consent</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="dataConsent"
                  checked={formData.dataConsent}
                  onCheckedChange={(checked) => handleInputChange("dataConsent", checked as boolean)}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label
                    htmlFor="dataConsent"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Data Processing Consent *
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    I consent to the processing of my personal and medical data for emergency response purposes. Data
                    will only be accessible to authorized medical personnel during emergencies.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox
                  id="emergencyConsent"
                  checked={formData.emergencyConsent}
                  onCheckedChange={(checked) => handleInputChange("emergencyConsent", checked as boolean)}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label
                    htmlFor="emergencyConsent"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Emergency Contact Authorization *
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    I authorize JeevanKavach to contact my emergency contacts and share my location in case of an
                    emergency situation.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-blue-900 mb-2">Security Settings (Optional)</h4>
              <div className="space-y-2">
                <Label htmlFor="pin">4-Digit PIN for Profile Updates</Label>
                <Input
                  id="pin"
                  type="password"
                  maxLength={4}
                  value={formData.pin}
                  onChange={(e) => handleInputChange("pin", e.target.value)}
                  placeholder="Enter 4-digit PIN"
                />
                <p className="text-xs text-gray-500">This PIN will be required for future profile updates</p>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Your Privacy Matters</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Your data is encrypted and stored securely</li>
                <li>• Only authorized medical personnel can access your information</li>
                <li>• You can update or delete your data anytime</li>
                <li>• We comply with all data protection regulations</li>
              </ul>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-red-600 hover:text-red-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your JeevanKavach</h1>
            <p className="text-gray-600">Step {step} of 4: Complete your emergency profile</p>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Personal</span>
              <span>Medical</span>
              <span>Contacts</span>
              <span>Privacy</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-red-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle>Registration</CardTitle>
            <CardDescription>Provide accurate information to ensure effective emergency response</CardDescription>
          </CardHeader>
          <CardContent>
            {renderStepContent()}

            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={handlePrevious} disabled={step === 1}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>

              {step < 4 ? (
                <Button onClick={handleNext} className="bg-red-600 hover:bg-red-700">
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!formData.dataConsent || !formData.emergencyConsent}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Create Profile
                  <Shield className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
