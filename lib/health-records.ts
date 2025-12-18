import { createClient } from "@supabase/supabase-js"

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

export interface HealthRecord {
  id: string
  user_id: string
  title: string
  filename: string
  file_path: string
  file_size: number
  file_type: string
  category: string
  notes?: string
  is_critical: boolean
  file_hash: string
  created_at: string
  updated_at: string
}

export interface HealthRecordUpload {
  title: string
  category: string
  notes?: string
  is_critical: boolean
  file: File
}

export interface HealthRecordStats {
  total_records: number
  critical_records: number
  total_size: number
  categories: number
  recent_uploads: number
}

// Generate SHA-256 hash for file
async function generateFileHash(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer()
  const hashBuffer = await crypto.subtle.digest("SHA-256", arrayBuffer)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")
}

// Upload health record
export async function uploadHealthRecord(
  record: HealthRecordUpload,
  onProgress?: (progress: number) => void,
): Promise<{ success: boolean; data?: HealthRecord; error?: string }> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    // Generate file hash for duplicate detection
    const fileHash = await generateFileHash(record.file)

    // Check for duplicates
    const { data: existingFile } = await supabase
      .from("user_health_files")
      .select("id, title")
      .eq("user_id", user.id)
      .eq("file_hash", fileHash)
      .single()

    if (existingFile) {
      return {
        success: false,
        error: `Duplicate file detected. Similar file already exists: "${existingFile.title}"`,
      }
    }

    // Generate unique file path
    const fileExtension = record.file.name.split(".").pop()
    const fileName = `${user.id}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExtension}`

    // Upload file to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("health-records")
      .upload(fileName, record.file, {
        cacheControl: "3600",
        upsert: false,
      })

    if (uploadError) {
      return { success: false, error: `Upload failed: ${uploadError.message}` }
    }

    // Save record metadata to database
    const { data: dbData, error: dbError } = await supabase
      .from("user_health_files")
      .insert({
        user_id: user.id,
        title: record.title,
        filename: record.file.name,
        file_path: uploadData.path,
        file_size: record.file.size,
        file_type: record.file.type,
        category: record.category,
        notes: record.notes,
        is_critical: record.is_critical,
        file_hash: fileHash,
      })
      .select()
      .single()

    if (dbError) {
      // Clean up uploaded file if database insert fails
      await supabase.storage.from("health-records").remove([uploadData.path])
      return { success: false, error: `Database error: ${dbError.message}` }
    }

    // Log the upload
    await logFileAccess(dbData.id, "upload")

    return { success: true, data: dbData }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

// Get user's health records
export async function getHealthRecords(filters?: {
  category?: string
  is_critical?: boolean
  search?: string
}): Promise<{ success: boolean; data?: HealthRecord[]; error?: string }> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    let query = supabase
      .from("user_health_files")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    // Apply filters
    if (filters?.category && filters.category !== "all") {
      query = query.eq("category", filters.category)
    }

    if (filters?.is_critical !== undefined) {
      query = query.eq("is_critical", filters.is_critical)
    }

    if (filters?.search) {
      query = query.or(
        `title.ilike.%${filters.search}%,notes.ilike.%${filters.search}%,filename.ilike.%${filters.search}%`,
      )
    }

    const { data, error } = await query

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, data: data || [] }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

// Get health record by ID
export async function getHealthRecord(id: string): Promise<{ success: boolean; data?: HealthRecord; error?: string }> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    const { data, error } = await supabase
      .from("user_health_files")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .single()

    if (error) {
      return { success: false, error: error.message }
    }

    // Log the access
    await logFileAccess(id, "view")

    return { success: true, data }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

// Download health record file
export async function downloadHealthRecord(
  id: string,
): Promise<{ success: boolean; data?: Blob; filename?: string; error?: string }> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    // Get record metadata
    const { data: record, error: recordError } = await supabase
      .from("user_health_files")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .single()

    if (recordError || !record) {
      return { success: false, error: "Record not found" }
    }

    // Download file from storage
    const { data: fileData, error: downloadError } = await supabase.storage
      .from("health-records")
      .download(record.file_path)

    if (downloadError) {
      return { success: false, error: `Download failed: ${downloadError.message}` }
    }

    // Log the download
    await logFileAccess(id, "download")

    return {
      success: true,
      data: fileData,
      filename: record.filename,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

// Update health record
export async function updateHealthRecord(
  id: string,
  updates: Partial<Pick<HealthRecord, "title" | "category" | "notes" | "is_critical">>,
): Promise<{ success: boolean; data?: HealthRecord; error?: string }> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    const { data, error } = await supabase
      .from("user_health_files")
      .update(updates)
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single()

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, data }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

// Delete health record
export async function deleteHealthRecord(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    // Get record to find file path
    const { data: record, error: recordError } = await supabase
      .from("user_health_files")
      .select("file_path")
      .eq("id", id)
      .eq("user_id", user.id)
      .single()

    if (recordError || !record) {
      return { success: false, error: "Record not found" }
    }

    // Delete file from storage
    const { error: storageError } = await supabase.storage.from("health-records").remove([record.file_path])

    if (storageError) {
      console.warn("Failed to delete file from storage:", storageError.message)
    }

    // Delete record from database
    const { error: dbError } = await supabase.from("user_health_files").delete().eq("id", id).eq("user_id", user.id)

    if (dbError) {
      return { success: false, error: dbError.message }
    }

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

// Get health records statistics
export async function getHealthRecordsStats(): Promise<{ success: boolean; data?: HealthRecordStats; error?: string }> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    const { data, error } = await supabase.rpc("get_health_records_stats", { p_user_id: user.id })

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, data }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

// Log file access for audit trail
async function logFileAccess(
  fileId: string,
  accessType: "view" | "download" | "upload" | "emergency_access",
): Promise<void> {
  try {
    await supabase.rpc("log_health_file_access", {
      p_file_id: fileId,
      p_access_type: accessType,
      p_ip_address: null, // Could be populated from request headers
      p_user_agent: typeof navigator !== "undefined" ? navigator.userAgent : null,
    })
  } catch (error) {
    console.warn("Failed to log file access:", error)
  }
}

// Get critical health records for emergency responders
export async function getCriticalHealthRecords(
  userId: string,
): Promise<{ success: boolean; data?: HealthRecord[]; error?: string }> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: "User not authenticated" }
    }

    // Verify user is an emergency responder
    const { data: profile } = await supabase
      .from("user_profiles")
      .select("role, is_verified")
      .eq("user_id", user.id)
      .single()

    if (!profile || profile.role !== "responder" || !profile.is_verified) {
      return { success: false, error: "Unauthorized access" }
    }

    const { data, error } = await supabase
      .from("user_health_files")
      .select("*")
      .eq("user_id", userId)
      .eq("is_critical", true)
      .order("created_at", { ascending: false })

    if (error) {
      return { success: false, error: error.message }
    }

    // Log emergency access for each file
    if (data) {
      for (const record of data) {
        await logFileAccess(record.id, "emergency_access")
      }
    }

    return { success: true, data: data || [] }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    }
  }
}

// Validate file before upload
export function validateHealthRecordFile(file: File): { valid: boolean; error?: string } {
  const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
  const ALLOWED_TYPES = [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/jpg",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]

  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: "File size must be less than 10MB" }
  }

  // Check file type
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: "File type not supported. Please upload PDF, JPG, PNG, or DOC files." }
  }

  // Check file name length
  if (file.name.length > 255) {
    return { valid: false, error: "File name is too long. Please use a shorter name." }
  }

  return { valid: true }
}

// Format file size for display
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

// Get file type icon
export function getFileTypeIcon(fileType: string): string {
  if (fileType.includes("pdf")) return "📄"
  if (fileType.includes("image")) return "🖼️"
  if (fileType.includes("word") || fileType.includes("document")) return "📝"
  return "📁"
}

// Document categories with metadata
export const DOCUMENT_CATEGORIES = [
  {
    value: "prescription",
    label: "Prescription",
    description: "Medical prescriptions and medication lists",
    color: "bg-blue-100 text-blue-800",
  },
  {
    value: "medical-report",
    label: "Medical Report",
    description: "Doctor reports, consultation notes, and medical summaries",
    color: "bg-green-100 text-green-800",
  },
  {
    value: "allergy",
    label: "Allergy Information",
    description: "Allergy test results and sensitivity reports",
    color: "bg-red-100 text-red-800",
  },
  {
    value: "blood-group",
    label: "Blood Group Certificate",
    description: "Blood type certification and compatibility reports",
    color: "bg-red-100 text-red-800",
  },
  {
    value: "imaging",
    label: "Medical Imaging",
    description: "X-rays, MRI, CT scans, and other medical images",
    color: "bg-purple-100 text-purple-800",
  },
  {
    value: "discharge",
    label: "Discharge Summary",
    description: "Hospital discharge papers and treatment summaries",
    color: "bg-orange-100 text-orange-800",
  },
  {
    value: "vaccination",
    label: "Vaccination Record",
    description: "Immunization records and vaccination certificates",
    color: "bg-teal-100 text-teal-800",
  },
  {
    value: "lab-report",
    label: "Lab Report",
    description: "Laboratory test results and pathology reports",
    color: "bg-indigo-100 text-indigo-800",
  },
  {
    value: "other",
    label: "Other",
    description: "Other medical documents and health records",
    color: "bg-gray-100 text-gray-800",
  },
]
