// CaseKeeper - Supabase Schema for Legal Case Management
// Database types for TypeScript

export type DocumentType = 
  | 'foia_request'
  | 'foia_response'
  | 'legal_draft'
  | 'correspondence'
  | 'police_report'
  | 'trespass_order'
  | 'email'
  | 'screenshot'
  | 'oath_of_office'
  | 'registry_deeds'
  | 'certified_mail'
  | 'ps3811'
  | 'evidence'
  | 'other'

export type PartyType = 
  | 'library'
  | 'police'
  | 'government'
  | 'attorney'
  | 'court'
  | 'myself'
  | 'other'

export type CaseStatus = 
  | 'active'
  | 'pending_foia'
  | 'pending_response'
  | 'litigation'
  | 'resolved'
  | 'on_hold'

export interface Party {
  id: string
  name: string
  type: PartyType
  role: string // e.g., "Director", "Police Chief", "Mayor"
  organization?: string // e.g., "Kilton Library", "Lebanon PD"
  email?: string
  phone?: string
  address?: string
  notes?: string
  created_at: string
}

export interface Case {
  id: string
  name: string
  description?: string
  status: CaseStatus
  start_date: string
  end_date?: string
  created_at: string
  updated_at: string
}

export interface Document {
  id: string
  case_id: string
  title: string
  type: DocumentType
  description?: string
  file_url?: string
  content?: string
  date_received?: string
  date_sent?: string
  tags: string[]
  party_id?: string // who sent/received it
  foia_request_id?: string // if related to a FOIA request
  certified_mail_number?: string
  ps3811_url?: string
  is_exculpatory?: boolean
  is_contradictory?: boolean
  notes?: string
  created_at: string
  updated_at: string
}

export interface FOIARequest {
  id: string
  case_id: string
  agency: string
  address: string
  subject: string
  description?: string
  date_sent: string
  deadline?: string
  status: 'draft' | 'submitted' | 'pending' | 'partial' | 'complete' | 'denied' | 'appealed'
  attachments?: string[] // document IDs
  response_ids?: string[] // document IDs of responses
  fee_waiver_requested: boolean
  fee_waiver_granted?: boolean
  fee_amount?: number
  notes?: string
  created_at: string
  updated_at: string
}

export interface CertifiedMail {
  id: string
  case_id: string
  recipient_party_id?: string
  recipient_name: string
  recipient_address: string
  tracking_number: string
  ps3811_url?: string
  date_sent: string
  date_delivered?: string
  service_type: 'certified' | 'registered' | 'priority' | 'first_class' | 'other'
  signature_required: boolean
  contents_summary?: string
  document_ids?: string[] // documents included
  status: 'preparing' | 'sent' | 'in_transit' | 'delivered' | 'returned' | 'failed'
  notes?: string
  created_at: string
  updated_at: string
}

export interface TimelineEvent {
  id: string
  case_id: string
  title: string
  description?: string
  date: string
  time?: string
  event_type: 'incident' | 'document' | 'foia' | 'correspondence' | 'filing' | 'hearing' | 'action' | 'other'
  party_ids?: string[]
  document_ids?: string[]
  is_key_event?: boolean // highlighted in timeline
  created_at: string
}

export interface Template {
  id: string
  name: string
  category: 'foia' | 'correspondence' | 'legal' | 'other'
  content: string
  variables: string[] // e.g., ['{{NAME}}', '{{DATE}}', '{{ADDRESS}}']
  description?: string
  is_public: boolean
  created_by?: string
  created_at: string
  updated_at: string
}

export interface EvidenceAnalysis {
  id: string
  case_id: string
  document_id?: string
  analysis_type: 'contradiction' | 'omission' | 'timeline_gap' | 'credibility' | 'procedural' | 'other'
  title: string
  description: string
  supporting_evidence?: string[]
  conflicting_evidence?: string[]
  significance: 'low' | 'medium' | 'high' | 'critical'
  created_at: string
}
