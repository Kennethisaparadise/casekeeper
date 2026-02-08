import { z } from 'zod'

// Case schemas
export const caseSchema = z.object({
  name: z.string().min(1, 'Case name is required').max(200),
  description: z.string().max(2000).optional(),
  status: z.enum(['active', 'pending', 'closed', 'archived']).default('active'),
})

export const caseUpdateSchema = caseSchema.partial()

// Party schemas
export const partySchema = z.object({
  name: z.string().min(1, 'Name is required').max(200),
  organization: z.string().max(200).optional(),
  role: z.string().max(100).optional(),
  behavior: z.string().max(2000).optional(),
  threat_level: z.enum(['low', 'medium', 'high', 'critical']).default('medium'),
})

// Document schemas
export const documentSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  type: z.enum(['pleading', 'motion', 'letter', 'evidence', 'correspondence', 'other']),
  description: z.string().max(2000).optional(),
})

// FOIA schemas
export const foiaSchema = z.object({
  agency: z.string().min(1, 'Agency is required').max(200),
  subject: z.string().max(500).optional(),
  status: z.enum(['draft', 'pending', 'submitted', 'under_review', 'approved', 'denied', 'appealed']).default('draft'),
  date_sent: z.string().optional(),
})

// Timeline schemas
export const timelineSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  date: z.string().min(1, 'Date is required'),
  event_type: z.string().max(50).optional(),
  description: z.string().max(2000).optional(),
})

// Evidence schemas
export const evidenceSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  type: z.enum(['document', 'recording', 'photo', 'testimony', 'other']),
  significance: z.enum(['low', 'medium', 'high', 'critical']).default('medium'),
  description: z.string().max(2000).optional(),
  source: z.string().max(500).optional(),
})

// Certified mail schemas
export const certifiedMailSchema = z.object({
  recipient_name: z.string().min(1, 'Recipient is required').max(200),
  tracking_number: z.string().max(100).optional(),
  status: z.enum(['preparing', 'sent', 'delivered', 'returned', 'rejected']).default('preparing'),
})

// Form validation helper
export const validateForm = <T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; errors: Record<string, string> } => {
  const result = schema.safeParse(data)
  
  if (result.success) {
    return { success: true, data: result.data }
  }
  
  const errors: Record<string, string> = {}
  result.error.errors.forEach((error) => {
    const path = error.path.join('.')
    errors[path] = error.message
  })
  
  return { success: false, errors }
}
