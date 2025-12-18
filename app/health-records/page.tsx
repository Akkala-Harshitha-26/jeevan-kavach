"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Upload,
  FileText,
  Search,
  Filter,
  Download,
  Trash2,
  Eye,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Building2,
  Heart,
  Shield,
  X,
  Plus,
} from "lucide-react"
import LoadingSpinner from "@/components/loading-spinner"

interface HealthRecord {
  id: string
  title: string
  category: string
  filename: string
  fileSize: number
  uploadDate: string
  notes?: string
  isCritical: boolean
  fileUrl: string
  fileType: string
}

const DOCUMENT_CATEGORIES = [
  { value: "prescription", label: "Prescription", icon: FileText },
  { value: "medical-report", label: "Medical Report", icon: Heart },
  { value: "allergy", label: "Allergy Information", icon: AlertTriangle },
  { value: "blood-group", label: "Blood Group Certificate", icon: Heart },
  { value: "imaging", label: "Medical Imaging", icon: Eye },
  { value: "discharge", label: "Discharge Summary", icon: Building2 },
  { value: "vaccination", label: "Vaccination Record", icon: Shield },
  { value: "lab-report", label: "Lab Report", icon: FileText },
  { value: "other", label: "Other", icon: FileText },
]

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/jpg",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]

export default function HealthRecordsPage() {
  const [records, setRecords] = useState<HealthRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showCriticalOnly, setShowCriticalOnly] = useState(false)
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [uploadError, setUploadError] = useState("")
  const [uploadSuccess, setUploadSuccess] = useState("")

  // Upload form state
  const [uploadForm, setUploadForm] = useState({
    title: "",
    category: "",
    notes: "",
    isCritical: false,
    file: null as File | null,
  })

  useEffect(() => {
    loadHealthRecords()
  }, [])

  const loadHealthRecords = async () => {
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const mockRecords: HealthRecord[] = [
        {
          id: "1",
          title: "Blood Test Report - January 2024",
          category: "lab-report",
          filename: "blood-test-jan-2024.pdf",
          fileSize: 1024000,
          uploadDate: "2024-01-15",
          notes: "Routine blood work, all values normal",
          isCritical: false,
          fileUrl: "/placeholder-document.pdf",
          fileType: "application/pdf",
        },
        {
          id: "2",
          title: "Diabetes Medication Prescription",
          category: "prescription",
          filename: "diabetes-prescription.pdf",
          fileSize: 512000,
          uploadDate: "2024-01-10",
          notes: "Monthly diabetes medication refill",
          isCritical: true,
          fileUrl: "/placeholder-document.pdf",
          fileType: "application/pdf",
        },
        {
          id: "3",
          title: "Allergy Test Results",
          category: "allergy",
          filename: "allergy-test-results.pdf",
          fileSize: 2048000,
          uploadDate: "2024-01-05",
          notes: "Confirmed allergies to penicillin and shellfish",
          isCritical: true,
          fileUrl: "/placeholder-document.pdf",
          fileType: "application/pdf",
        },
        {
          id: "4",
          title: "Chest X-Ray",
          category: "imaging",
          filename: "chest-xray-2024.jpg",
          fileSize: 3072000,
          uploadDate: "2023-12-20",
          notes: "Annual health checkup - clear",
          isCritical: false,
          fileUrl: "/placeholder-image.jpg",
          fileType: "image/jpeg",
        },
      ]

      setRecords(mockRecords)
      setIsLoading(false)
    }, 1000)
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setUploadError("")

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      setUploadError("File size must be less than 10MB")
      return
    }

    // Validate file type
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setUploadError("File type not supported. Please upload PDF, JPG, PNG, or DOC files.")
      return
    }

    setUploadForm((prev) => ({ ...prev, file }))
  }

  const handleUpload = async () => {
    if (!uploadForm.file || !uploadForm.title || !uploadForm.category) {
      setUploadError("Please fill in all required fields")
      return
    }

    setIsUploading(true)
    setUploadProgress(0)
    setUploadError("")

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval)
          return 90
        }
        return prev + 10
      })
    }, 200)

    // Simulate API call
    setTimeout(() => {
      clearInterval(progressInterval)
      setUploadProgress(100)

      const newRecord: HealthRecord = {
        id: Date.now().toString(),
        title: uploadForm.title,
        category: uploadForm.category,
        filename: uploadForm.file!.name,
        fileSize: uploadForm.file!.size,
        uploadDate: new Date().toISOString().split("T")[0],
        notes: uploadForm.notes,
        isCritical: uploadForm.isCritical,
        fileUrl: URL.createObjectURL(uploadForm.file!),
        fileType: uploadForm.file!.type,
      }

      setRecords((prev) => [newRecord, ...prev])
      setUploadSuccess("File uploaded successfully!")
      setShowUploadForm(false)
      setUploadForm({
        title: "",
        category: "",
        notes: "",
        isCritical: false,
        file: null,
      })
      setIsUploading(false)
      setUploadProgress(0)

      setTimeout(() => setUploadSuccess(""), 3000)
    }, 2000)
  }

  const handleDelete = (recordId: string) => {
    setRecords((prev) => prev.filter((record) => record.id !== recordId))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getCategoryIcon = (category: string) => {
    const categoryData = DOCUMENT_CATEGORIES.find((cat) => cat.value === category)
    const IconComponent = categoryData?.icon || FileText
    return <IconComponent className="h-4 w-4" />
  }

  const getCategoryLabel = (category: string) => {
    const categoryData = DOCUMENT_CATEGORIES.find((cat) => cat.value === category)
    return categoryData?.label || "Other"
  }

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.filename.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "all" || record.category === selectedCategory
    const matchesCritical = !showCriticalOnly || record.isCritical

    return matchesSearch && matchesCategory && matchesCritical
  })

  const criticalRecordsCount = records.filter((record) => record.isCritical).length
  const totalFileSize = records.reduce((total, record) => total + record.fileSize, 0)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Records</h1>
            <p className="text-gray-600 mt-2">Manage your medical documents securely</p>
          </div>
          <Button onClick={() => setShowUploadForm(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Upload Document
          </Button>
        </div>

        {/* Success Alert */}
        {uploadSuccess && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">{uploadSuccess}</AlertDescription>
          </Alert>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Records</p>
                  <p className="text-2xl font-bold text-gray-900">{records.length}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Critical Records</p>
                  <p className="text-2xl font-bold text-red-600">{criticalRecordsCount}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Storage Used</p>
                  <p className="text-2xl font-bold text-gray-900">{formatFileSize(totalFileSize)}</p>
                </div>
                <Upload className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Categories</p>
                  <p className="text-2xl font-bold text-gray-900">{new Set(records.map((r) => r.category)).size}</p>
                </div>
                <Filter className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upload Form Modal */}
        {showUploadForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Upload Health Document</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setShowUploadForm(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <CardDescription>Upload medical documents, prescriptions, and health records</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {uploadError && (
                  <Alert className="border-red-200 bg-red-50">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-800">{uploadError}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Document Title *</Label>
                    <Input
                      id="title"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm((prev) => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g., Blood Test Report - January 2024"
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select
                      value={uploadForm.category}
                      onValueChange={(value) => setUploadForm((prev) => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select document category" />
                      </SelectTrigger>
                      <SelectContent>
                        {DOCUMENT_CATEGORIES.map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            <div className="flex items-center gap-2">
                              <category.icon className="h-4 w-4" />
                              {category.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="file">File *</Label>
                    <Input id="file" type="file" onChange={handleFileSelect} accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" />
                    <p className="text-xs text-gray-500 mt-1">Supported formats: PDF, JPG, PNG, DOC. Max size: 10MB</p>
                  </div>

                  <div>
                    <Label htmlFor="notes">Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      value={uploadForm.notes}
                      onChange={(e) => setUploadForm((prev) => ({ ...prev, notes: e.target.value }))}
                      placeholder="Add any additional notes about this document..."
                      rows={3}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="critical"
                      checked={uploadForm.isCritical}
                      onCheckedChange={(checked) =>
                        setUploadForm((prev) => ({ ...prev, isCritical: checked as boolean }))
                      }
                    />
                    <Label htmlFor="critical" className="text-sm">
                      Mark as critical (accessible to emergency responders)
                    </Label>
                  </div>

                  {isUploading && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Uploading...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={handleUpload}
                    disabled={isUploading || !uploadForm.file || !uploadForm.title || !uploadForm.category}
                    className="flex-1"
                  >
                    {isUploading ? "Uploading..." : "Upload Document"}
                  </Button>
                  <Button variant="outline" onClick={() => setShowUploadForm(false)} disabled={isUploading}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search documents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {DOCUMENT_CATEGORIES.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center space-x-2">
                <Checkbox id="critical-filter" checked={showCriticalOnly} onCheckedChange={setShowCriticalOnly} />
                <Label htmlFor="critical-filter" className="text-sm whitespace-nowrap">
                  Critical only
                </Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Records List */}
        <div className="space-y-4">
          {filteredRecords.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No documents found</h3>
                <p className="text-gray-600 mb-4">
                  {records.length === 0
                    ? "Upload your first health document to get started."
                    : "Try adjusting your search or filter criteria."}
                </p>
                {records.length === 0 && (
                  <Button onClick={() => setShowUploadForm(true)} className="gap-2">
                    <Upload className="h-4 w-4" />
                    Upload Document
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            filteredRecords.map((record) => (
              <Card key={record.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          {getCategoryIcon(record.category)}
                          <h3 className="font-semibold text-gray-900">{record.title}</h3>
                        </div>
                        {record.isCritical && (
                          <Badge variant="destructive" className="text-xs">
                            Critical
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(record.uploadDate).toLocaleDateString()}
                        </span>
                        <span>{getCategoryLabel(record.category)}</span>
                        <span>{formatFileSize(record.fileSize)}</span>
                      </div>

                      {record.notes && <p className="text-sm text-gray-700 mb-3">{record.notes}</p>}

                      <p className="text-xs text-gray-500">{record.filename}</p>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <Eye className="h-4 w-4" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(record.id)}
                        className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
