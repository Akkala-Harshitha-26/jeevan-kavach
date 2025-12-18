import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "your-supabase-url",
  process.env.SUPABASE_SERVICE_ROLE_KEY || "your-supabase-service-role-key",
)

interface SOSRequest {
  userHash: string
  victimData: {
    id: string
    name: string
    phone: string
    bloodGroup: string
    allergies?: string
    chronicConditions?: string[]
    emergencyContacts: Array<{
      name: string
      phone: string
      relation: string
      is_primary: boolean
    }>
  }
  location: {
    lat: number
    lng: number
    timestamp: number
  }
  scannerInfo: {
    role: string
    timestamp: string
  }
}

interface SOSResult {
  contact: string
  type: "emergency_contact" | "hospital" | "emergency_service"
  success: boolean
  error?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: SOSRequest = await request.json()
    const { userHash, victimData, location, scannerInfo } = body

    // Demo mode - simulate SOS without actual SMS sending
    const isDemoMode = userHash.startsWith("demo-hash-")

    if (isDemoMode) {
      // Simulate processing delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Return mock successful results
      const mockResults: SOSResult[] = [
        { contact: "Priya Sharma (+91 9876543211)", type: "emergency_contact", success: true },
        { contact: "Dr. Amit Kumar (+91 9876543212)", type: "emergency_contact", success: true },
        { contact: "AIIMS Emergency", type: "hospital", success: true },
        { contact: "Emergency Police (100)", type: "emergency_service", success: true },
        { contact: "Emergency Ambulance (108)", type: "emergency_service", success: true },
      ]

      return NextResponse.json({
        success: true,
        sosId: `demo-sos-${Date.now()}`,
        results: mockResults,
        summary: {
          total: mockResults.length,
          successful: mockResults.length,
          failed: 0,
        },
      })
    }

    // Validate required fields
    if (!userHash || !victimData || !location) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    // Check for recent SOS to prevent spam
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString()
    const { data: recentSOS } = await supabase
      .from("emergency_alerts")
      .select("id")
      .eq("user_hash", userHash)
      .gte("created_at", fiveMinutesAgo)
      .limit(1)

    if (recentSOS && recentSOS.length > 0) {
      return NextResponse.json(
        { success: false, error: "SOS already sent recently. Please wait 5 minutes." },
        { status: 429 },
      )
    }

    const results: SOSResult[] = []
    const mapsLink = `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`

    // Generate emergency message for contacts
    const emergencyMessage = `🚨 JEEVAN KAVACH EMERGENCY ALERT 🚨

VICTIM: ${victimData.name}
BLOOD GROUP: ${victimData.bloodGroup}
${victimData.allergies ? `ALLERGIES: ${victimData.allergies}` : ""}

📍 LOCATION: ${mapsLink}
⏰ TIME: ${new Date().toLocaleString()}

This person has met with an accident and needs immediate help. Please respond immediately.

- JeevanKavach Emergency System`

    // Generate hospital message
    const hospitalMessage = `🏥 HOSPITAL EMERGENCY DISPATCH 🏥

PATIENT: ${victimData.name}
BLOOD TYPE: ${victimData.bloodGroup}
${victimData.allergies ? `ALLERGIES: ${victimData.allergies}` : ""}
${victimData.chronicConditions?.length ? `CONDITIONS: ${victimData.chronicConditions.join(", ")}` : ""}

📍 LOCATION: ${mapsLink}
GPS: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}

⏰ TIME: ${new Date().toLocaleString()}

IMMEDIATE MEDICAL ATTENTION REQUIRED
Dispatched via JeevanKavach Emergency System`

    // Send SMS to emergency contacts
    for (const contact of victimData.emergencyContacts) {
      try {
        const smsResult = await sendSMS(contact.phone, emergencyMessage)
        results.push({
          contact: `${contact.name} (${contact.phone})`,
          type: "emergency_contact",
          success: smsResult.success,
          error: smsResult.error,
        })
      } catch (error) {
        results.push({
          contact: `${contact.name} (${contact.phone})`,
          type: "emergency_contact",
          success: false,
          error: error instanceof Error ? error.message : "SMS failed",
        })
      }

      // Small delay to prevent rate limiting
      await new Promise((resolve) => setTimeout(resolve, 500))
    }

    // Get nearby hospitals and emergency services
    const { data: hospitals } = await supabase
      .from("responders")
      .select("name, phone_number")
      .eq("type", "hospital")
      .eq("is_active", true)
      .limit(5)

    // Send to hospitals
    if (hospitals) {
      for (const hospital of hospitals) {
        try {
          const smsResult = await sendSMS(hospital.phone_number, hospitalMessage)
          results.push({
            contact: hospital.name,
            type: "hospital",
            success: smsResult.success,
            error: smsResult.error,
          })
        } catch (error) {
          results.push({
            contact: hospital.name,
            type: "hospital",
            success: false,
            error: error instanceof Error ? error.message : "SMS failed",
          })
        }

        await new Promise((resolve) => setTimeout(resolve, 500))
      }
    }

    // Send to emergency services
    const emergencyServices = [
      { name: "Emergency Police (100)", phone: "+91-100" },
      { name: "Emergency Ambulance (108)", phone: "+91-108" },
      { name: "Emergency Fire (101)", phone: "+91-101" },
    ]

    for (const service of emergencyServices) {
      try {
        const smsResult = await sendSMS(service.phone, hospitalMessage)
        results.push({
          contact: service.name,
          type: "emergency_service",
          success: smsResult.success,
          error: smsResult.error,
        })
      } catch (error) {
        results.push({
          contact: service.name,
          type: "emergency_service",
          success: false,
          error: error instanceof Error ? error.message : "SMS failed",
        })
      }

      await new Promise((resolve) => setTimeout(resolve, 500))
    }

    // Create emergency alert record
    const { data: alertRecord, error: alertError } = await supabase
      .from("emergency_alerts")
      .insert([
        {
          user_hash: userHash,
          victim_name: victimData.name,
          blood_group: victimData.bloodGroup,
          allergies: victimData.allergies,
          chronic_conditions: victimData.chronicConditions,
          location_lat: location.lat,
          location_lng: location.lng,
          scanner_info: scannerInfo,
          status: "active",
          contacts_notified: results.filter((r) => r.success).map((r) => r.contact),
          notification_results: results,
          created_at: new Date().toISOString(),
        },
      ])
      .select()
      .single()

    if (alertError) {
      console.error("Failed to create alert record:", alertError)
    }

    // Log the SOS event
    await supabase.from("scan_logs").insert([
      {
        user_id: victimData.id,
        user_hash: userHash,
        scanned_by: "Emergency SOS System",
        responder_role: "emergency_sos",
        location_lat: location.lat,
        location_lng: location.lng,
        scan_timestamp: new Date().toISOString(),
        sos_triggered: true,
        scan_notes: `SOS triggered with ${results.filter((r) => r.success).length}/${results.length} successful alerts`,
      },
    ])

    const successCount = results.filter((r) => r.success).length
    const totalCount = results.length

    return NextResponse.json({
      success: successCount > 0,
      sosId: alertRecord?.id,
      results,
      summary: {
        total: totalCount,
        successful: successCount,
        failed: totalCount - successCount,
      },
    })
  } catch (error) {
    console.error("SOS API Error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

async function sendSMS(phoneNumber: string, message: string): Promise<{ success: boolean; error?: string }> {
  try {
    // Use Supabase Edge Function for SMS sending
    const { data, error } = await supabase.functions.invoke("send-sms", {
      body: {
        to: phoneNumber,
        message: message,
        priority: "high",
      },
    })

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: data?.success || true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "SMS sending failed",
    }
  }
}
