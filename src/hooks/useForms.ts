import { useCallback } from 'react'
import { useCaseStore } from '../store/caseStore'
import { validateForm, caseSchema, partySchema, foiaSchema, timelineSchema, evidenceSchema, certifiedMailSchema, documentSchema } from '../lib/validation'
import type { Case, Party, FOIARequest, CertifiedMail, TimelineEvent, EvidenceAnalysis, Document } from '../types/database'

interface UseFormOptions<T> {
  onSuccess?: (data: T) => void
  onError?: (errors: Record<string, string>) => void
}

export function useCaseForm(options: UseFormOptions<Case> = {}) {
  const addCase = useCaseStore((s) => s.addCase)
  const updateCase = useCaseStore((s) => s.updateCase)
  
  const submit = useCallback((data: unknown, caseId?: string) => {
    const result = validateForm(caseSchema, data)
    
    if (!result.success) {
      options.onError?.(result.errors)
      return false
    }
    
    if (caseId) {
      updateCase(caseId, result.data)
    } else {
      addCase(result.data)
    }
    
    options.onSuccess?.(result.data)
    return true
  }, [addCase, updateCase, options])
  
  return { submit }
}

export function usePartyForm(options: UseFormOptions<Party> = {}) {
  const addParty = useCaseStore((s) => s.addParty)
  const updateParty = useCaseStore((s) => s.updateParty)
  
  const submit = useCallback((data: unknown, partyId?: string) => {
    const result = validateForm(partySchema, data)
    
    if (!result.success) {
      options.onError?.(result.errors)
      return false
    }
    
    if (partyId) {
      updateParty(partyId, result.data)
    } else {
      addParty(result.data)
    }
    
    options.onSuccess?.(result.data)
    return true
  }, [addParty, updateParty, options])
  
  return { submit }
}

export function useFOIAForm(options: UseFormOptions<FOIARequest> = {}) {
  const addFOIARequest = useCaseStore((s) => s.addFOIARequest)
  const updateFOIARequest = useCaseStore((s) => s.updateFOIARequest)
  
  const submit = useCallback((data: unknown, foiaId?: string) => {
    const result = validateForm(foiaSchema, data)
    
    if (!result.success) {
      options.onError?.(result.errors)
      return false
    }
    
    if (foiaId) {
      updateFOIARequest(foiaId, result.data)
    } else {
      addFOIARequest(result.data)
    }
    
    options.onSuccess?.(result.data)
    return true
  }, [addFOIARequest, updateFOIARequest, options])
  
  return { submit }
}

export function useTimelineForm(options: UseFormOptions<TimelineEvent> = {}) {
  const addTimelineEvent = useCaseStore((s) => s.addTimelineEvent)
  const updateTimelineEvent = useCaseStore((s) => s.updateTimelineEvent)
  
  const submit = useCallback((data: unknown, eventId?: string) => {
    const result = validateForm(timelineSchema, data)
    
    if (!result.success) {
      options.onError?.(result.errors)
      return false
    }
    
    if (eventId) {
      updateTimelineEvent(eventId, result.data)
    } else {
      addTimelineEvent(result.data)
    }
    
    options.onSuccess?.(result.data)
    return true
  }, [addTimelineEvent, updateTimelineEvent, options])
  
  return { submit }
}

export function useEvidenceForm(options: UseFormOptions<EvidenceAnalysis> = {}) {
  const addAnalysis = useCaseStore((s) => s.addAnalysis)
  const updateAnalysis = useCaseStore((s) => s.updateAnalysis)
  
  const submit = useCallback((data: unknown, analysisId?: string) => {
    const result = validateForm(evidenceSchema, data)
    
    if (!result.success) {
      options.onError?.(result.errors)
      return false
    }
    
    if (analysisId) {
      updateAnalysis(analysisId, result.data)
    } else {
      addAnalysis(result.data)
    }
    
    options.onSuccess?.(result.data)
    return true
  }, [addAnalysis, updateAnalysis, options])
  
  return { submit }
}

export function useMailForm(options: UseFormOptions<CertifiedMail> = {}) {
  const addCertifiedMail = useCaseStore((s) => s.addCertifiedMail)
  const updateCertifiedMail = useCaseStore((s) => s.updateCertifiedMail)
  
  const submit = useCallback((data: unknown, mailId?: string) => {
    const result = validateForm(certifiedMailSchema, data)
    
    if (!result.success) {
      options.onError?.(result.errors)
      return false
    }
    
    if (mailId) {
      updateCertifiedMail(mailId, result.data)
    } else {
      addCertifiedMail(result.data)
    }
    
    options.onSuccess?.(result.data)
    return true
  }, [addCertifiedMail, updateCertifiedMail, options])
  
  return { submit }
}

export function useDocumentForm(options: UseFormOptions<Document> = {}) {
  const addDocument = useCaseStore((s) => s.addDocument)
  const updateDocument = useCaseStore((s) => s.updateDocument)
  
  const submit = useCallback((data: unknown, docId?: string) => {
    const result = validateForm(documentSchema, data)
    
    if (!result.success) {
      options.onError?.(result.errors)
      return false
    }
    
    if (docId) {
      updateDocument(docId, result.data)
    } else {
      addDocument(result.data)
    }
    
    options.onSuccess?.(result.data)
    return true
  }, [addDocument, updateDocument, options])
  
  return { submit }
}
