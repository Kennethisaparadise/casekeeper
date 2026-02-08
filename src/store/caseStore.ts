import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import type { Case, Party, Document, FOIARequest, CertifiedMail, TimelineEvent, Template, EvidenceAnalysis } from '../types/database'

interface CaseStore {
  // State
  cases: Case[]
  activeCaseId: string | null
  theme: 'light' | 'dark'
  
  // Actions - Cases
  setActiveCase: (caseId: string | null) => void
  addCase: (case_: Omit<Case, 'id' | 'created_at' | 'updated_at'>) => string
  updateCase: (id: string, updates: Partial<Case>) => void
  deleteCase: (id: string) => void
  
  // Actions - Parties
  addParty: (party: Omit<Party, 'id' | 'created_at'>) => string
  updateParty: (id: string, updates: Partial<Party>) => void
  deleteParty: (id: string) => void
  
  // Actions - Documents
  addDocument: (doc: Omit<Document, 'id' | 'created_at' | 'updated_at'>) => string
  updateDocument: (id: string, updates: Partial<Document>) => void
  deleteDocument: (id: string) => void
  
  // Actions - FOIA
  addFOIARequest: (req: Omit<FOIARequest, 'id' | 'created_at' | 'updated_at'>) => string
  updateFOIARequest: (id: string, updates: Partial<FOIARequest>) => void
  deleteFOIARequest: (id: string) => void
  
  // Actions - Mail
  addCertifiedMail: (mail: Omit<CertifiedMail, 'id' | 'created_at' | 'updated_at'>) => string
  updateCertifiedMail: (id: string, updates: Partial<CertifiedMail>) => void
  deleteCertifiedMail: (id: string) => void
  
  // Actions - Timeline
  addTimelineEvent: (event: Omit<TimelineEvent, 'id' | 'created_at'>) => string
  updateTimelineEvent: (id: string, updates: Partial<TimelineEvent>) => void
  deleteTimelineEvent: (id: string) => void
  
  // Actions - Templates
  addTemplate: (template: Omit<Template, 'id' | 'created_at' | 'updated_at'>) => string
  updateTemplate: (id: string, updates: Partial<Template>) => void
  deleteTemplate: (id: string) => void
  
  // Actions - Evidence
  addAnalysis: (analysis: Omit<EvidenceAnalysis, 'id' | 'created_at'>) => string
  updateAnalysis: (id: string, updates: Partial<EvidenceAnalysis>) => void
  deleteAnalysis: (id: string) => void
  
  // Actions - Theme
  setTheme: (theme: 'light' | 'dark') => void
  
  // Selectors
  getActiveCase: () => Case | undefined
  getCaseParties: (caseId: string) => Party[]
  getCaseDocuments: (caseId: string) => Document[]
  getCaseFOIAs: (caseId: string) => FOIARequest[]
  getCaseMail: (caseId: string) => CertifiedMail[]
  getCaseTimeline: (caseId: string) => TimelineEvent[]
}

const now = () => new Date().toISOString()

export const useCaseStore = create<CaseStore>()(
  persist(
    (set, get) => ({
      // Initial state
      cases: [],
      activeCaseId: null,
      theme: 'light',
      
      // Theme actions
      setTheme: (theme) => set({ theme }),
      
      // Case actions
      setActiveCase: (caseId) => set({ activeCaseId: caseId }),
      
      addCase: (case_) => {
        const id = uuidv4()
        set((state) => ({
          cases: [...state.cases, { ...case_, id, created_at: now(), updated_at: now() }]
        }))
        return id
      },
      
      updateCase: (id, updates) => set((state) => ({
        cases: state.cases.map((c) => 
          c.id === id ? { ...c, ...updates, updated_at: now() } : c
        )
      })),
      
      deleteCase: (id) => set((state) => ({
        cases: state.cases.filter((c) => c.id !== id),
        activeCaseId: state.activeCaseId === id ? null : state.activeCaseId
      })),
      
      // Party actions
      parties: [],
      addParty: (party) => {
        const id = uuidv4()
        set((state) => ({
          parties: [...state.parties, { ...party, id, created_at: now() }]
        }))
        return id
      },
      updateParty: (id, updates) => set((state) => ({
        parties: state.parties.map((p) => p.id === id ? { ...p, ...updates } : p)
      })),
      deleteParty: (id) => set((state) => ({
        parties: state.parties.filter((p) => p.id !== id)
      })),
      
      // Document actions
      documents: [],
      addDocument: (doc) => {
        const id = uuidv4()
        set((state) => ({
          documents: [...state.documents, { ...doc, id, created_at: now(), updated_at: now() }]
        }))
        return id
      },
      updateDocument: (id, updates) => set((state) => ({
        documents: state.documents.map((d) => 
          d.id === id ? { ...d, ...updates, updated_at: now() } : d
        )
      })),
      deleteDocument: (id) => set((state) => ({
        documents: state.documents.filter((d) => d.id !== id)
      })),
      
      // FOIA actions
      foiaRequests: [],
      addFOIARequest: (req) => {
        const id = uuidv4()
        set((state) => ({
          foiaRequests: [...state.foiaRequests, { ...req, id, created_at: now(), updated_at: now() }]
        }))
        return id
      },
      updateFOIARequest: (id, updates) => set((state) => ({
        foiaRequests: state.foiaRequests.map((r) => 
          r.id === id ? { ...r, ...updates, updated_at: now() } : r
        )
      })),
      deleteFOIARequest: (id) => set((state) => ({
        foiaRequests: state.foiaRequests.filter((r) => r.id !== id)
      })),
      
      // Mail actions
      certifiedMail: [],
      addCertifiedMail: (mail) => {
        const id = uuidv4()
        set((state) => ({
          certifiedMail: [...state.certifiedMail, { ...mail, id, created_at: now(), updated_at: now() }]
        }))
        return id
      },
      updateCertifiedMail: (id, updates) => set((state) => ({
        certifiedMail: state.certifiedMail.map((m) => 
          m.id === id ? { ...m, ...updates, updated_at: now() } : m
        )
      })),
      deleteCertifiedMail: (id) => set((state) => ({
        certifiedMail: state.certifiedMail.filter((m) => m.id !== id)
      })),
      
      // Timeline actions
      timelineEvents: [],
      addTimelineEvent: (event) => {
        const id = uuidv4()
        set((state) => ({
          timelineEvents: [...state.timelineEvents, { ...event, id, created_at: now() }]
        }))
        return id
      },
      updateTimelineEvent: (id, updates) => set((state) => ({
        timelineEvents: state.timelineEvents.map((e) => 
          e.id === id ? { ...e, ...updates } : e
        )
      })),
      deleteTimelineEvent: (id) => set((state) => ({
        timelineEvents: state.timelineEvents.filter((e) => e.id !== id)
      })),
      
      // Template actions
      templates: [],
      addTemplate: (template) => {
        const id = uuidv4()
        set((state) => ({
          templates: [...state.templates, { ...template, id, created_at: now(), updated_at: now() }]
        }))
        return id
      },
      updateTemplate: (id, updates) => set((state) => ({
        templates: state.templates.map((t) => 
          t.id === id ? { ...t, ...updates, updated_at: now() } : t
        )
      })),
      deleteTemplate: (id) => set((state) => ({
        templates: state.templates.filter((t) => t.id !== id)
      })),
      
      // Analysis actions
      analyses: [],
      addAnalysis: (analysis) => {
        const id = uuidv4()
        set((state) => ({
          analyses: [...state.analyses, { ...analysis, id, created_at: now() }]
        }))
        return id
      },
      updateAnalysis: (id, updates) => set((state) => ({
        analyses: state.analyses.map((a) => 
          a.id === id ? { ...a, ...updates } : a
        )
      })),
      deleteAnalysis: (id) => set((state) => ({
        analyses: state.analyses.filter((a) => a.id !== id)
      })),
      
      // Selectors
      getActiveCase: () => {
        const state = get()
        return state.cases.find((c) => c.id === state.activeCaseId)
      },
      
      getCaseParties: (caseId) => get().parties,
      getCaseDocuments: (caseId) => get().documents.filter((d) => d.case_id === caseId),
      getCaseFOIAs: (caseId) => get().foiaRequests.filter((r) => r.case_id === caseId),
      getCaseMail: (caseId) => get().certifiedMail.filter((m) => m.case_id === caseId),
      getCaseTimeline: (caseId) => get().timelineEvents
        .filter((e) => e.case_id === caseId)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    }),
    {
      name: 'casekeeper-storage',
    }
  )
)
