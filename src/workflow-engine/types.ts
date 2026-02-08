/**
 * CaseKeeper Workflow Engine - Core Types
 * Defines the fundamental structures for document workflows and timeline management
 */

// ============================================================================
// Document Types
// ============================================================================

export type DocumentCategory = 'foia' | 'litigation' | 'correspondence' | 'administrative';

export type DocumentType =
  // FOIA
  | 'foia_request_federal'
  | 'foia_request_state'
  | 'foia_request_local'
  | 'foia_appeal'
  | 'foia_complaint'
  // Litigation
  | 'demand_letter'
  | 'complaint_civil'
  | 'motion_dismiss'
  | 'motion_summary_judgment'
  | 'discovery_request'
  | 'response_brief'
  | 'reply_brief'
  | 'affidavit'
  // Correspondence
  | 'cover_letter'
  | 'follow_up'
  | 'extension_request'
  | 'extension_response'
  // Administrative
  | 'affidavit_service'
  | 'proof_of_service'
  | 'notice';

// ============================================================================
// Response Types
// ============================================================================

export type ResponseCategory =
  | 'production_complete'   // Full documents received
  | 'production_partial'   // Some documents, some withheld
  | 'no_response'          // Silence / ignored
  | 'objection'            // Privilege / exemption claim
  | 'extension_granted'    // They get more time
  | 'extension_denied'      // No extension
  | 'motion_filed'         // They filed a motion
  | 'ruling_favorable'     // Court ruled in your favor
  | 'ruling_unfavorable'   // Court ruled against you
  | 'settlement_offer'     // They want to settle
  | 'other';

// ============================================================================
// Step & Action Definitions
// ============================================================================

export interface WorkflowStep {
  id: string;
  order: number;
  description: string;
  timingDays: number;           // Days from previous step
  timingType: 'calendar' | 'business';
  deadlineWarningDays: number;  // Days before deadline to alert
  suggestedActions: SuggestedAction[];
  conditions?: StepCondition[];
}

export interface SuggestedAction {
  id: string;
  text: string;
  type: 'document' | 'tactical' | 'calendar' | 'alert';
  priority: 'immediate' | 'soon' | 'when_due';
  timeline?: string;  // e.g., "Within 10 business days"
  notes?: string;
}

export interface StepCondition {
  type: 'response_type' | 'document_status' | 'time_elapsed';
  value: string;
  action: 'include_step' | 'skip_step' | 'modify_step';
}

// ============================================================================
// Workflow Templates
// ============================================================================

export interface WorkflowTemplate {
  id: string;
  documentType: DocumentType;
  category: DocumentCategory;
  name: string;
  description: string;
  initialStep: WorkflowStep;
  responseMap: ResponseMap;
  escalationPaths: EscalationPath[];
  crossCaseTriggers: CrossCaseTrigger[];
}

export interface ResponseMap {
  [responseType: string]: {
    nextSteps: string[];        // Step IDs to execute
    newActions: SuggestedAction[];
    timelineAdjustment?: number; // Modify wait time
  };
}

export interface EscalationPath {
  id: string;
  trigger: 'no_response_days' | 'objection_received' | 'unfavorable_ruling';
  targetCategory: DocumentCategory;
  suggestedDocuments: DocumentType[];
  tactics: SuggestedAction[];
}

export interface CrossCaseTrigger {
  event: 'foia_exhausted' | 'lawsuit_warranted' | 'settlement_discussion';
  action: 'create_case' | 'link_case' | 'suggest_counsel';
}

// ============================================================================
// Timing & Deadline Engine
// ============================================================================

export interface TimelineEntry {
  stepId: string;
  documentId: string;
  caseId: string;
  expectedDate: Date;
  deadlineDate?: Date;
  warningDate: Date;
  status: 'pending' | 'in_progress' | 'completed' | 'overdue' | 'escalated';
  actualDate?: Date;
}

export interface DeadlineCalculation {
  baseDays: number;
  businessDays: boolean;
  weekendsExcluded: boolean;
  holidaysExcluded: boolean;
  jurisdiction?: string;
  adjustedDays: number;
  calculatedDate: Date;
}

// ============================================================================
// Tactical Playbook
// ============================================================================

export interface TacticalPlaybook {
  id: string;
  name: string;
  scenarios: TacticalScenario[];
}

export interface TacticalScenario {
  trigger: string;  // Response type or condition
  title: string;
  description: string;
  recommendedActions: TacticalAction[];
  strategicNotes: string[];
}

export interface TacticalAction {
  sequence: number;
  action: string;
  timing: string;
  recipients?: string[];
  template?: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
}

// ============================================================================
// Workflow State
// ============================================================================

export interface ActiveWorkflow {
  id: string;
  templateId: string;
  caseId: string;
  documentId: string;
  currentStepId: string;
  status: 'active' | 'paused' | 'completed' | 'abandoned';
  startedAt: Date;
  updatedAt: Date;
  timeline: TimelineEntry[];
  customNotes?: string;
}

export interface WorkflowContext {
  workflow: ActiveWorkflow;
  caseType: string;
  jurisdiction?: string;
  opposingParties?: string[];
  previousAttempts?: string[];
  customStrategy?: string;
}
