/**
 * CaseKeeper Workflow Engine - FOIA Case-Type Specific Workflows
 * FOIA request and appeal document templates and logic
 */

import type { WorkflowTemplate, DocumentType, WorkflowStep } from '../types';

// ============================================================================
// FOIA Workflow Constants
// ============================================================================

const FOIA_RESPONSE_DEADLINE_BUSINESS = 20; // Federal FOIA: 20 business days
const FOIA_APPEAL_DEADLINE_CALENDAR = 90; // Federal: 90 calendar days
const FOIA_EXPEDITED_DEADLINE = 10; // Expedited processing: 10 days

// ============================================================================
// FOIA Request Workflow Template
// ============================================================================

export const FOIA_REQUEST_WORKFLOW: WorkflowTemplate = {
  id: 'foia_request_workflow',
  documentType: 'foia_request_federal',
  category: 'foia',
  name: 'FOIA Request Workflow',
  description: 'Complete lifecycle for federal FOIA requests',
  initialStep: {
    id: 'request_submitted',
    order: 1,
    description: 'FOIA request submitted to agency',
    timingDays: 0,
    timingType: 'calendar',
    deadlineWarningDays: 3,
    suggestedActions: [
      {
        id: 'confirm_receipt',
        text: 'Confirm agency received request',
        type: 'document',
        priority: 'soon',
        timeline: 'Within 5 business days',
        notes: 'Call FOIA office, document conversation',
      },
      {
        id: 'calendar_response_deadline',
        text: 'Calendar 20 business day response deadline',
        type: 'calendar',
        priority: 'immediate',
        notes: 'Add 10-day warning alert',
      },
      {
        id: 'calendar_appeal_deadline',
        text: 'Calendar 90-day appeal deadline',
        type: 'calendar',
        priority: 'immediate',
        notes: 'Add 30-day warning alert',
      },
    ],
  },
  responseMap: {
    acknowledgment: {
      nextSteps: ['waiting_production'],
      newActions: [
        {
          id: 'track_request',
          text: 'Add request to rolling production tracker',
          type: 'calendar',
          priority: 'soon',
        },
      ],
    },
    no_response: {
      nextSteps: ['follow_up_1', 'escalate_liaison'],
      newActions: [
        {
          id: 'send_follow_up',
          text: 'Send formal follow-up letter',
          type: 'document',
          priority: 'immediate',
          timeline: 'Day 1',
          notes: 'Reference request number and statutory deadline',
        },
        {
          id: 'call_foia_office',
          text: 'Call agency FOIA office',
          type: 'tactical',
          priority: 'immediate',
          timeline: 'Day 1-2',
        },
        {
          id: 'escalate_liaison',
          text: 'Escalate to Public Liaison',
          type: 'document',
          priority: 'soon',
          timeline: 'Day 5',
        },
      ],
    },
    production_complete: {
      nextSteps: ['review_documents', 'file_record'],
      newActions: [
        {
          id: 'review_production',
          text: 'Review received documents for completeness',
          type: 'document',
          priority: 'soon',
          timeline: 'Within 10 business days',
          notes: 'Check against request scope',
        },
        {
          id: 'assess_adequacy',
          text: 'Assess if production is adequate',
          type: 'tactical',
          priority: 'soon',
          notes: 'Glom test: reasonably describes records sought',
        },
      ],
    },
    production_partial: {
      nextSteps: ['review_vaughn', 'appeal_withholdings'],
      newActions: [
        {
          id: 'request_vaughn',
          text: 'Request detailed Vaughn index',
          type: 'document',
          priority: 'immediate',
          notes: 'Without Vaughn, cannot evaluate exemptions',
        },
        {
          id: 'assess_exemptions',
          text: 'Analyze exemption claims',
          type: 'tactical',
          priority: 'high',
          timeline: 'Within 10 days',
        },
        {
          id: 'prepare_appeal',
          text: 'Prepare administrative appeal',
          type: 'document',
          priority: 'critical',
          timeline: 'Before 90-day deadline',
        },
      ],
    },
    objection: {
      nextSteps: ['assess_objection', 'prepare_appeal'],
      newActions: [
        {
          id: 'analyze_objection',
          text: 'Analyze legal basis for objection',
          type: 'tactical',
          priority: 'immediate',
          timeline: 'Within 5 days',
        },
        {
          id: 'draft_response',
          text: 'Draft response to objection',
          type: 'document',
          priority: 'soon',
        },
      ],
    },
    extension_granted: {
      nextSteps: ['acknowledge_extension', 'reset_timeline'],
      newActions: [
        {
          id: 'send_ack',
          text: 'Send acknowledgment of extension',
          type: 'document',
          priority: 'soon',
          timeline: 'Within 3 days',
        },
        {
          id: 'update_calendar',
          text: 'Update calendar with new deadline',
          type: 'calendar',
          priority: 'immediate',
        },
      ],
    },
    extension_denied: {
      nextSteps: ['maintain_timeline', 'prepare_escalation'],
      newActions: [
        {
          id: 'treat_as_expired',
          text: 'Treat deadline as expired',
          type: 'tactical',
          priority: 'immediate',
        },
        {
          id: 'accelerate_appeal',
          text: 'Accelerate appeal preparation',
          type: 'document',
          priority: 'high',
        },
      ],
    },
  },
  escalationPaths: [
    {
      id: 'foia_to_litigation',
      trigger: 'no_response_days',
      targetCategory: 'litigation',
      suggestedDocuments: ['complaint_civil', 'demand_letter'],
      tactics: [
        {
          id: 'escalate_tactics',
          text: 'Consider escalation to litigation',
          type: 'tactical',
          priority: 'high',
        },
      ],
    },
  ],
  crossCaseTriggers: [
    {
      event: 'foia_exhausted',
      action: 'create_case',
    },
  ],
};

// ============================================================================
// FOIA Appeal Workflow Template
// ============================================================================

export const FOIA_APPEAL_WORKFLOW: WorkflowTemplate = {
  id: 'foia_appeal_workflow',
  documentType: 'foia_appeal',
  category: 'foia',
  name: 'FOIA Appeal Workflow',
  description: 'Lifecycle for FOIA administrative appeals',
  initialStep: {
    id: 'appeal_filed',
    order: 1,
    description: 'Administrative appeal filed',
    timingDays: 0,
    timingType: 'calendar',
    deadlineWarningDays: 5,
    suggestedActions: [
      {
        id: 'confirm_filing',
        text: 'Confirm appeal received by agency',
        type: 'document',
        priority: 'soon',
        timeline: 'Within 3 business days',
      },
      {
        id: 'calendar_decision_deadline',
        text: 'Calendar appeal decision deadline (20 business days)',
        type: 'calendar',
        priority: 'immediate',
      },
    ],
  },
  responseMap: {
    appeal_granted: {
      nextSteps: ['monitor_production', 'review_received'],
      newActions: [
        {
          id: 'track_production',
          text: 'Monitor for document production',
          type: 'calendar',
          priority: 'soon',
          timeline: 'Rolling production expected',
        },
        {
          id: 'review_appealed_docs',
          text: 'Review documents specifically appealed',
          type: 'document',
          priority: 'high',
        },
      ],
    },
    appeal_denied: {
      nextSteps: ['assess_litigation', 'calendar_lawsuit_deadline'],
      newActions: [
        {
          id: 'assess_appeal_ruling',
          text: 'Analyze denial rationale',
          type: 'tactical',
          priority: 'immediate',
        },
        {
          id: 'calendar_litigation_deadline',
          text: 'Calendar lawsuit deadline (6 months)',
          type: 'calendar',
          priority: 'critical',
        },
        {
          id: 'evaluate_grounds',
          text: 'Evaluate grounds for litigation',
          type: 'tactical',
          priority: 'high',
        },
      ],
    },
    no_response: {
      nextSteps: ['treat_as_denied', 'assess_litigation'],
      newActions: [
        {
          id: 'unreasonable_delay',
          text: 'Treat as denial (unreasonable delay)',
          type: 'tactical',
          priority: 'immediate',
        },
        {
          id: 'proceed_litigation',
          text: 'Proceed with litigation consideration',
          type: 'tactical',
          priority: 'high',
        },
      ],
    },
  },
  escalationPaths: [
    {
      id: 'appeal_to_litigation',
      trigger: 'unfavorable_ruling',
      targetCategory: 'litigation',
      suggestedDocuments: ['complaint_civil', 'demand_letter'],
      tactics: [
        {
          id: 'litigation_path',
          text: 'FOIA exhausted - proceed to litigation',
          type: 'document',
          priority: 'critical',
        },
      ],
    },
  ],
  crossCaseTriggers: [
    {
      event: 'lawsuit_warranted',
      action: 'create_case',
    },
  ],
};

// ============================================================================
// Helper Functions
// ============================================================================

export function getFoiaWorkflow(documentType: DocumentType): WorkflowTemplate | null {
  switch (documentType) {
    case 'foia_request_federal':
    case 'foia_request_state':
    case 'foia_request_local':
      return FOIA_REQUEST_WORKFLOW;
    case 'foia_appeal':
      return FOIA_APPEAL_WORKFLOW;
    default:
      return null;
  }
}

export function calculateFoiaDeadline(
  requestDate: Date,
  documentType: DocumentType,
  hasExpedited: boolean = false
): Date {
  const businessDays = hasExpedited
    ? FOIA_EXPEDITED_DEADLINE
    : FOIA_RESPONSE_DEADLINE_BUSINESS;

  const result = new Date(requestDate);

  // Add business days
  for (let i = 0; i < businessDays; ) {
    result.setDate(result.getDate() + 1);
    const dayOfWeek = result.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      i++;
    }
  }

  return result;
}

export function getFoiaAppealDeadline(requestDate: Date): Date {
  const result = new Date(requestDate);
  result.setDate(result.getDate() + FOIA_APPEAL_DEADLINE_CALENDAR);
  return result;
}

/**
 * Get all FOIA workflow templates
 */
export function getAllFoiaWorkflows(): WorkflowTemplate[] {
  return [FOIA_REQUEST_WORKFLOW, FOIA_APPEAL_WORKFLOW];
}
