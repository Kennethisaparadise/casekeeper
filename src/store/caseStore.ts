// CaseKeeper - Zustand Store for State Management
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Case, Document, Party, FOIARequest, CertifiedMail, TimelineEvent, Template, EvidenceAnalysis, DocumentType, PartyType, CaseStatus } from '../types/database'
import { v4 as uuidv4 } from 'uuid'

interface CaseStore {
  // Cases
  cases: Case[]
  activeCaseId: string | null
  setActiveCase: (caseId: string | null) => void
  addCase: (case_: Omit<Case, 'id' | 'created_at' | 'updated_at'>) => string
  updateCase: (id: string, updates: Partial<Case>) => void
  deleteCase: (id: string) => void
  
  // Parties
  parties: Party[]
  addParty: (party: Omit<Party, 'id' | 'created_at'>) => string
  updateParty: (id: string, updates: Partial<Party>) => void
  deleteParty: (id: string) => void
  
  // Documents
  documents: Document[]
  addDocument: (doc: Omit<Document, 'id' | 'created_at' | 'updated_at'>) => string
  updateDocument: (id: string, updates: Partial<Document>) => void
  deleteDocument: (id: string) => void
  
  // FOIA Requests
  foiaRequests: FOIARequest[]
  addFOIARequest: (req: Omit<FOIARequest, 'id' | 'created_at' | 'updated_at'>) => string
  updateFOIARequest: (id: string, updates: Partial<FOIARequest>) => void
  deleteFOIARequest: (id: string) => void
  
  // Certified Mail
  certifiedMail: CertifiedMail[]
  addCertifiedMail: (mail: Omit<CertifiedMail, 'id' | 'created_at' | 'updated_at'>) => string
  updateCertifiedMail: (id: string, updates: Partial<CertifiedMail>) => void
  deleteCertifiedMail: (id: string) => void
  
  // Timeline
  timelineEvents: TimelineEvent[]
  addTimelineEvent: (event: Omit<TimelineEvent, 'id' | 'created_at'>) => string
  updateTimelineEvent: (id: string, updates: Partial<TimelineEvent>) => void
  deleteTimelineEvent: (id: string) => void
  
  // Templates
  templates: Template[]
  addTemplate: (template: Omit<Template, 'id' | 'created_at' | 'updated_at'>) => string
  updateTemplate: (id: string, updates: Partial<Template>) => void
  deleteTemplate: (id: string) => void
  
  // Analysis
  analyses: EvidenceAnalysis[]
  addAnalysis: (analysis: Omit<EvidenceAnalysis, 'id' | 'created_at'>) => string
  updateAnalysis: (id: string, updates: Partial<EvidenceAnalysis>) => void
  deleteAnalysis: (id: string) => void
  
  // Utils
  getCaseParties: (caseId: string) => Party[]
  getCaseDocuments: (caseId: string) => Document[]
  getCaseFOIAs: (caseId: string) => FOIARequest[]
  getCaseMail: (caseId: string) => CertifiedMail[]
  getCaseTimeline: (caseId: string) => TimelineEvent[]
}

export const useCaseStore = create<CaseStore>()(
  persist(
    (set, get) => ({
      // Cases
      cases: [],
      activeCaseId: null,
      
      setActiveCase: (caseId) => set({ activeCaseId: caseId }),
      
      addCase: (case_) => {
        const id = uuidv4()
        const now = new Date().toISOString()
        set((state) => ({
          cases: [...state.cases, { ...case_, id, created_at: now, updated_at: now }]
        }))
        return id
      },
      
      updateCase: (id, updates) => set((state) => ({
        cases: state.cases.map((c) => 
          c.id === id ? { ...c, ...updates, updated_at: new Date().toISOString() } : c
        )
      })),
      
      deleteCase: (id) => set((state) => ({
        cases: state.cases.filter((c) => c.id !== id),
        activeCaseId: state.activeCaseId === id ? null : state.activeCaseId
      })),
      
      // Parties
      parties: [],
      
      addParty: (party) => {
        const id = uuidv4()
        const now = new Date().toISOString()
        set((state) => ({
          parties: [...state.parties, { ...party, id, created_at: now }]
        }))
        return id
      },
      
      updateParty: (id, updates) => set((state) => ({
        parties: state.parties.map((p) => p.id === id ? { ...p, ...updates } : p)
      })),
      
      deleteParty: (id) => set((state) => ({
        parties: state.parties.filter((p) => p.id !== id)
      })),
      
      // Documents
      documents: [],
      
      addDocument: (doc) => {
        const id = uuidv4()
        const now = new Date().toISOString()
        set((state) => ({
          documents: [...state.documents, { ...doc, id, created_at: now, updated_at: now }]
        }))
        return id
      },
      
      updateDocument: (id, updates) => set((state) => ({
        documents: state.documents.map((d) => 
          d.id === id ? { ...d, ...updates, updated_at: new Date().toISOString() } : d
        )
      })),
      
      deleteDocument: (id) => set((state) => ({
        documents: state.documents.filter((d) => d.id !== id)
      })),
      
      // FOIA Requests
      foiaRequests: [],
      
      addFOIARequest: (req) => {
        const id = uuidv4()
        const now = new Date().toISOString()
        set((state) => ({
          foiaRequests: [...state.foiaRequests, { ...req, id, created_at: now, updated_at: now }]
        }))
        return id
      },
      
      updateFOIARequest: (id, updates) => set((state) => ({
        foiaRequests: state.foiaRequests.map((r) => 
          r.id === id ? { ...r, ...updates, updated_at: new Date().toISOString() } : r
        )
      })),
      
      deleteFOIARequest: (id) => set((state) => ({
        foiaRequests: state.foiaRequests.filter((r) => r.id !== id)
      })),
      
      // Certified Mail
      certifiedMail: [],
      
      addCertifiedMail: (mail) => {
        const id = uuidv4()
        const now = new Date().toISOString()
        set((state) => ({
          certifiedMail: [...state.certifiedMail, { ...mail, id, created_at: now, updated_at: now }]
        }))
        return id
      },
      
      updateCertifiedMail: (id, updates) => set((state) => ({
        certifiedMail: state.certifiedMail.map((m) => 
          m.id === id ? { ...m, ...updates, updated_at: new Date().toISOString() } : m
        )
      })),
      
      deleteCertifiedMail: (id) => set((state) => ({
        certifiedMail: state.certifiedMail.filter((m) => m.id !== id)
      })),
      
      // Timeline
      timelineEvents: [],
      
      addTimelineEvent: (event) => {
        const id = uuidv4()
        set((state) => ({
          timelineEvents: [...state.timelineEvents, { ...event, id, created_at: new Date().toISOString() }]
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
      
      // Templates
      templates: [
        {
          id: '1',
          name: 'FBI FOIA Request',
          category: 'foia',
          content: `[YOUR INFO]
[DATE]

Federal Bureau of Investigation
Record/Information Dissemination Section
170 Marcel Drive
Winchester, VA 22602-4833

Re: Freedom of Information Act Request — {{NAME}}

Dear FOIA Officer:

I am requesting all records in FBI possession regarding me related to incidents at {{LIBRARY}}, {{LOCATION}}, occurring {{DATES}}:

1. INVESTIGATIVE FILES
Any case files, "persons" files, investigative materials, or communications regarding:
- Trespass orders issued against me ({{DATES}})
- {{INCIDENT_TYPE}} dispute at {{LIBRARY}}
- Any investigations initiated based on referrals from {{AGENCIES}}

2. EXCULPATORY EVIDENCE
I have obtained, via local FOIA, certified documentary evidence of serious misconduct:
- Falsified incident reports: {{DESCRIPTION_OF_FALSE_REPORTS}}
- Document concealment: {{DESCRIPTION}}
- Evidence tampering: {{DESCRIPTION}}
- Oath of office violations: {{DESCRIPTION}}
- Unlawful entry: {{DESCRIPTION}}

3. DATABASE SEARCH
Please search all relevant indices including but not limited to:
- NCIC (National Crime Information Center)
- Triple-I (Triple Integrated Index)
- Guardian
- Sentinel

4. FEE WAIVER JUSTIFICATION
I request a fee waiver as this request is in the public interest regarding:
- Potential 4th Amendment violations
- Constitutional violations by public officials
- Coordinated falsification of official records
- No commercial purpose

5. REQUEST FOR SEGREGABILITY
If any records are exempt from disclosure, please identify the specific statutory basis for each exemption and provide all reasonably segregable non-exempt portions.

Sincerely,
{{SIGNATURE}}
{{NAME}}
{{ADDRESS}}
{{EMAIL}}
{{PHONE}}`,
          variables: ['{{NAME}}', '{{DATE}}', '{{LIBRARY}}', '{{LOCATION}}', '{{DATES}}', '{{INCIDENT_TYPE}}', '{{AGENCIES}}', '{{DESCRIPTION_OF_FALSE_REPORTS}}', '{{DESCRIPTION}}', '{{SIGNATURE}}', '{{ADDRESS}}', '{{EMAIL}}', '{{PHONE}}'],
          description: 'Comprehensive FBI FOIA request template for federal records',
          is_public: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: '2',
          name: 'NH AG Complaint',
          category: 'legal',
          content: `[YOUR INFO]
[DATE]

New Hampshire Attorney General's Office
Office of the Attorney General
33 Capitol Street
Concord, NH 03301

Re: Formal Complaint — {{TITLE}}

Dear Attorney General:

I am filing a formal complaint regarding {{SUMMARY_OF_MISCONDUCT}}.

**INCIDENT CHRONOLOGY**

{{DETAILED_TIMELINE}}

**EVIDENCE OF CRIMINAL CONDUCT**

{{EVIDENCE_SECTIONS}}

**REQUEST FOR INVESTIGATION**

I request the NH Attorney General's Office investigate:
{{LIST_OF_INDIVIDUALS_TO_INVESTIGATE}}

**SUPPORTING EVIDENCE**

I have the following documentation available:
{{LIST_OF_EVIDENCE}}

I am available to provide additional documentation, testimony, and cooperation.

Respectfully,
{{SIGNATURE}}
{{NAME}}
{{ADDRESS}}
{{PHONE}}
{{EMAIL}}`,
          variables: ['{{TITLE}}', '{{SUMMARY_OF_MISCONDUCT}}', '{{DETAILED_TIMELINE}}', '{{EVIDENCE_SECTIONS}}', '{{LIST_OF_INDIVIDUALS_TO_INVESTIGATE}}', '{{LIST_OF_EVIDENCE}}', '{{SIGNATURE}}', '{{NAME}}', '{{ADDRESS}}', '{{PHONE}}', '{{EMAIL}}'],
          description: 'NH Attorney General formal complaint template',
          is_public: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ],
      
      addTemplate: (template) => {
        const id = uuidv4()
        const now = new Date().toISOString()
        set((state) => ({
          templates: [...state.templates, { ...template, id, created_at: now, updated_at: now }]
        }))
        return id
      },
      
      updateTemplate: (id, updates) => set((state) => ({
        templates: state.templates.map((t) => 
          t.id === id ? { ...t, ...updates, updated_at: new Date().toISOString() } : t
        )
      })),
      
      deleteTemplate: (id) => set((state) => ({
        templates: state.templates.filter((t) => t.id !== id)
      })),
      
      // Analysis
      analyses: [],
      
      addAnalysis: (analysis) => {
        const id = uuidv4()
        set((state) => ({
          analyses: [...state.analyses, { ...analysis, id, created_at: new Date().toISOString() }]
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
      
      // Utils
      getCaseParties: (caseId) => {
        // For now, return all parties - could filter by case association later
        return get().parties
      },
      
      getCaseDocuments: (caseId) => {
        return get().documents.filter((d) => d.case_id === caseId)
      },
      
      getCaseFOIAs: (caseId) => {
        return get().foiaRequests.filter((r) => r.case_id === caseId)
      },
      
      getCaseMail: (caseId) => {
        return get().certifiedMail.filter((m) => m.case_id === caseId)
      },
      
      getCaseTimeline: (caseId) => {
        return get().timelineEvents
          .filter((e) => e.case_id === caseId)
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      }
    }),
    {
      name: 'casekeeper-storage',
      partialize: (state) => ({
        cases: state.cases,
        parties: state.parties,
        documents: state.documents,
        foiaRequests: state.foiaRequests,
        certifiedMail: state.certifiedMail,
        timelineEvents: state.timelineEvents,
        templates: state.templates,
        analyses: state.analyses
      })
    }
  )
)
