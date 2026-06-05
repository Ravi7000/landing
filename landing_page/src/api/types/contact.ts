export interface ContactSubmissionRequest {
  subject: string
  message: string
  name?: string
  email?: string
  phoneNumber?: string
}

export interface ContactResponse {
  success: boolean
  data?: {
    contact: {
      id: number
      subject: string
      message: string
      name?: string
      email?: string
      phoneNumber?: string
      createdAt: string
      updatedAt: string
    }
  }
}
