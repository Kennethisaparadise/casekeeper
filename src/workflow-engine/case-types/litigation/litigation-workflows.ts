/**
 * CaseKeeper Workflow Engine - Litigation Case-Type Specific Workflows
 * Litigation document templates and lifecycle management
 */

import type { WorkflowTemplate, SuggestedAction } from '../types';

// ============================================================================
// Litigation Workflow Constants
// ============================================================================

const DEFAULT_ANSWER_DEADLINE = 21; // Days to answer complaint
const DEFAULT_MOTION_RESPONSE = 14; // Days to respond to motion
const DEFAULT_DISCOVERY_RESPONSE = 30; // Days to respond to discovery
const DISCOVERY_CUTOFF_CALENDAR = 180; // Standard discovery period

// ============================================================================
// Demand Letter Workflow
// ============================================================================

export const DEMAND_LETTER_WORKFLOW: WorkflowTemplate = {
  id: 'demand_letter_workflow',
  documentType: 'demand_letter',
  category: 'litigation',
  name: 'Demand Letter Workflow',
  description: 'Pre-litigation demand and settlement negotiation',
  initialStep: {
    id: 'demand_sent',
    order: 1,
    description: 'Demand letter sent to opposing party',
    timingDays: 0,
    timingType: 'calendar',
    deadlineWarningDays: 3,
    suggestedActions: [
      {
        id: 'confirm_service',
        text: 'Confirm receipt of demand letter',
        type: 'document',
        priority: 'soon',
        timeline: 'Within 3 business days',
        notes: 'Request read receipt or confirmation email',
      },
      {
        id: 'calendar_response_deadline',
        text: 'Calendar response deadline (typically 10-14 days)',
        type: 'calendar',
        priority: 'immediate',
      },
      {
        id: 'prepare_complaint',
        text: 'Prepare complaint for filing if no response',
        type: 'document',
        priority: 'soon',
        timeline: '7 days before deadline',
      },
    ],
  },
  responseMap: {
    settlement_offer: {
      nextSteps: ['evaluate_offer', 'negotiate'],
      newActions: [
        {
          id: 'evaluate_settlement',
          text: 'Evaluate settlement offer',
          type: 'tactical',
          priority: 'immediate',
          notes: 'Compare against case value and litigation costs',
        },
        {
          id: 'client_review',
          text: 'Present offer to client',
          type: 'tactical',
          priority: 'high',
          timeline: 'Within 5 days',
        },
      ],
    },
    counter_demand: {
      nextSteps: ['evaluate_counter', 'decide_response'],
      newActions: [
        {
          id: 'assess_counter',
          text: 'Assess counter-demand',
          type: 'tactical',
          priority: 'immediate',
        },
        {
          id: 'strategize_response',
          text: 'Decide accept/reject/counter',
          type: 'tactical',
          priority: 'high',
        },
      ],
    },
    rejection: {
      nextSteps: ['file_complaint', 'prepare_litigation'],
      newActions: [
        {
          id: 'file_complaint',
          text: 'File complaint in appropriate court',
          type: 'document',
          priority: 'critical',
          timeline: 'Within 1 week',
        },
        {
          id: 'calendar_statute_deadline',
          text: 'Verify within statute of limitations',
          type: 'calendar',
          priority: 'critical',
        },
      ],
    },
    no_response: {
      nextSteps: ['file_complaint', 'serve_process'],
      newActions: [
        {
          id: 'file_complaint',
          text: 'File complaint',
          type: 'document',
          priority: 'critical',
          timeline: 'Immediately',
        },
        {
          id: 'prepare_service',
          text: 'Prepare for service of process',
          type: 'tactical',
          priority: 'high',
        },
      ],
    },
    extension_request: {
      nextSteps: ['decide_extension', 'reset_timeline'],
      newActions: [
        {
          id: 'evaluate_extension',
          text: 'Evaluate extension request',
          type: 'tactical',
          priority: 'immediate',
          notes: 'Consider strategic value of granting',
        },
        {
          id: 'respond_extension',
          text: 'Respond to extension request',
          type: 'document',
          priority: 'high',
          timeline: 'Within 3 days',
        },
      ],
    },
  },
  escalationPaths: [
    {
      id: 'demand_to_complaint',
      trigger: 'no_response_days',
      targetCategory: 'litigation',
      suggestedDocuments: ['complaint_civil', 'summons_request'],
      tactics: [
        {
          id: 'escalate_tactics',
          text: 'Proceed with litigation filing',
          type: 'document',
          priority: 'critical',
        },
      ],
    },
  ],
  crossCaseTriggers: [
    {
      event: 'settlement_discussion',
      action: 'link_case',
    },
  ],
};

// ============================================================================
// Civil Complaint Workflow
// ============================================================================

export const COMPLAINT_WORKFLOW: WorkflowTemplate = {
  id: 'complaint_workflow',
  documentType: 'complaint_civil',
  category: 'litigation',
  name: 'Civil Complaint Workflow',
  description: 'Civil litigation from complaint through answer',
  initialStep: {
    id: 'complaint_filed',
    order: 1,
    description: 'Civil complaint filed with court',
    timingDays: 0,
    timingType: 'calendar',
    deadlineWarningDays: 2,
    suggestedActions: [
      {
        id: 'obtain_summons',
        text: 'Obtain summons from court',
        type: 'document',
        priority: 'immediate',
        timeline: 'Same day or next day',
      },
      {
        id: 'calendar_answer_deadline',
        text: 'Calendar defendant answer deadline (typically 21 days)',
        type: 'calendar',
        priority: 'critical',
        notes: 'Add 5-day warning',
      },
      {
        id: 'prepare_service',
        text: 'Prepare for service of process',
        type: 'tactical',
        priority: 'high',
        timeline: 'Within 5 days',
      },
    ],
  },
  responseMap: {
    answer_received: {
      nextSteps: ['review_ defenses', 'discovery_planning'],
      newActions: [
        {
          id: 'analyze_answer',
          text: 'Analyze answer and affirmative defenses',
          type: 'tactical',
          priority: 'immediate',
          timeline: 'Within 5 days',
        },
        {
          id: 'discovery_request',
          text: 'Prepare discovery requests',
          type: 'document',
          priority: 'high',
          timeline: 'Within 30 days',
        },
      ],
    },
    motion_dismiss_filed: {
      nextSteps: ['respond_motion', 'calendar_response'],
      newActions: [
        {
          id: 'calendar_motion_response',
          text: 'Calendar motion response deadline',
          type: 'calendar',
          priority: 'critical',
        },
        {
          id: 'analyze_motion',
          text: 'Analyze motion to dismiss arguments',
          type: 'tactical',
          priority: 'immediate',
        },
        {
          id: 'draft_response',
          text: 'Draft opposition to motion',
          type: 'document',
          priority: 'critical',
          timeline: 'Before deadline',
        },
      ],
    },
    default_judgment: {
      nextSteps: ['file_default', 'request_judgment'],
      newActions: [
        {
          id: 'file_default',
          text: 'File entry of default',
          type: 'document',
          priority: 'critical',
          timeline: 'Immediately after deadline passes',
        },
        {
          id: 'default_judgment',
          text: 'File motion for default judgment',
          type: 'document',
          priority: 'critical',
          timeline: 'Per jurisdiction rules',
        },
      ],
    },
    settlement_during_litigation: {
      nextSteps: ['negotiate_settlement', 'file_dismissal'],
      newActions: [
        {
          id: 'evaluate_settlement',
          text: 'Evaluate settlement offer',
          type: 'tactical',
          priority: 'immediate',
        },
        {
          id: 'draft_settlement',
          text: 'Draft settlement agreement',
          type: 'document',
          priority: 'high',
        },
        {
          id: 'file_dismissal',
          text: 'File stipulation of dismissal',
          type: 'document',
          priority: 'high',
        },
      ],
    },
  },
  escalationPaths: [],
  crossCaseTriggers: [
    {
      event: 'settlement_discussion',
      action: 'link_case',
    },
  ],
};

// ============================================================================
// Motion Response Workflow
// ============================================================================

export const MOTION_RESPONSE_WORKFLOW: WorkflowTemplate = {
  id: 'motion_response_workflow',
  documentType: 'response_brief',
  category: 'litigation',
  name: 'Motion Response Workflow',
  description: 'Responding to motions filed by opposing party',
  initialStep: {
    id: 'motion_received',
    order: 1,
    description: 'Motion received from opposing party',
    timingDays: 0,
    timingType: 'calendar',
    deadlineWarningDays: 3,
    suggestedActions: [
      {
        id: 'calendar_deadline',
        text: 'Calendar response deadline',
        type: 'calendar',
        priority: 'critical',
        notes: 'Usually 14-21 days depending on jurisdiction',
      },
      {
        id: 'analyze_motion',
        text: 'Analyze motion arguments',
        type: 'tactical',
        priority: 'immediate',
        timeline: 'Within 3 days',
      },
      {
        id: 'research_precedent',
        text: 'Research supporting precedent',
        type: 'tactical',
        priority: 'high',
        timeline: 'Within 7 days',
      },
    ],
  },
  responseMap: {
    motion_granted: {
      nextSteps: ['assess_implications', 'adjust_strategy'],
      newActions: [
        {
          id: 'analyze_ruling',
          text: 'Analyze ruling implications',
          type: 'tactical',
          priority: 'immediate',
        },
        {
          id: 'appeal_decision',
          text: 'Evaluate appeal options',
          type: 'tactical',
          priority: 'high',
        },
      ],
    },
    motion_denied: {
      nextSteps: ['proceed_case', 'prepare_next'],
      newActions: [
        {
          id: 'document_ruling',
          text: 'Document favorable ruling',
          type: 'document',
          priority: 'soon',
        },
        {
          id: 'leverage_ruling',
          text: 'Leverage ruling in negotiations',
          type: 'tactical',
          priority: 'high',
        },
      ],
    },
    motion_granted_in_part: {
      nextSteps: ['assess_partial', 'adjust_case'],
      newActions: [
        {
          id: 'analyze_partial',
          text: 'Analyze partial ruling',
          type: 'tactical',
          priority: 'immediate',
        },
        {
          id: 'revise_strategy',
          text: 'Revise case strategy',
          type: 'tactical',
          priority: 'high',
        },
      ],
    },
  },
  escalationPaths: [],
  crossCaseTriggers: [],
};

// ============================================================================
// Discovery Request Workflow
// ============================================================================

export const DISCOVERY_REQUEST_WORKFLOW: WorkflowTemplate = {
  id: 'discovery_workflow',
  documentType: 'discovery_request',
  category: 'litigation',
  name: 'Discovery Workflow',
  description: 'Managing discovery requests and responses',
  initialStep: {
    id: 'discovery_sent',
    order: 1,
    description: 'Discovery request sent to opposing party',
    timingDays: 0,
    timingType: 'calendar',
    deadlineWarningDays: 5,
    suggestedActions: [
      {
        id: 'calendar_response',
        text: 'Calendar discovery response deadline',
        type: 'calendar',
        priority: 'immediate',
        notes: 'Usually 30 days',
      },
      {
        id: 'prepare_tracking',
        text: 'Set up discovery tracking spreadsheet',
        type: 'document',
        priority: 'high',
      },
      {
        id: 'calendar_supplementation',
        text: 'Calendar supplementation deadline',
        type: 'calendar',
        priority: 'medium',
        notes: 'Usually 30 days after last response',
      },
    ],
  },
  responseMap: {
    discovery_production: {
      nextSteps: ['review_documents', 'follow_up'],
      newActions: [
        {
          id: 'review_production',
          text: 'Review produced documents',
          type: 'document',
          priority: 'immediate',
          timeline: 'Within 14 days',
        },
        {
          id: 'issue_objections',
          text: 'Issue discovery motions if needed',
          type: 'document',
          priority: 'high',
        },
      ],
    },
    objections_received: {
      nextSteps: ['assess_objections', 'motion_compel'],
      newActions: [
        {
          id: 'evaluate_objections',
          text: 'Evaluate validity of objections',
          type: 'tactical',
          priority: 'immediate',
        },
        {
          id: 'draft_motion',
          text: 'Draft motion to compel',
          type: 'document',
          priority: 'high',
          timeline: 'Before deadline',
        },
      ],
    },
    no_production: {
      nextSteps: ['send_letter', 'motion_compel'],
      newActions: [
        {
          id: 'send_letter',
          text: 'Send meet-and-confer letter',
          type: 'document',
          priority: 'immediate',
        },
        {
          id: 'motion_compel',
          text: 'File motion to compel',
          type: 'document',
          priority: 'high',
        },
      ],
    },
  },
  escalationPaths: [],
  crossCaseTriggers: [],
};

// ============================================================================
// Helper Functions
// ============================================================================

export function getLitigationWorkflow(documentType: string): WorkflowTemplate | null {
  switch (documentType) {
    case 'demand_letter':
      return DEMAND_LETTER_WORKFLOW;
    case 'complaint_civil':
      return COMPLAINT_WORKFLOW;
    case 'motion_dismiss':
    case 'motion_summary_judgment':
    case 'response_brief':
    case 'reply_brief':
      return MOTION_RESPONSE_WORKFLOW;
    case 'discovery_request':
      return DISCOVERY_REQUEST_WORKFLOW;
    default:
      return null;
  }
}

export function calculateLitigationDeadline(
  startDate: Date,
  documentType: string,
  _jurisdiction: string = 'federal'
): Date {
  const result = new Date(startDate);
  let days = 0;

  switch (documentType) {
    case 'complaint_civil':
      days = DEFAULT_ANSWER_DEADLINE;
      break;
    case 'response_brief':
      days = DEFAULT_MOTION_RESPONSE;
      break;
    case 'discovery_request':
      days = DEFAULT_DISCOVERY_RESPONSE;
      break;
    default:
      days = 21;
  }

  result.setDate(result.getDate() + days);
  return result;
}

export function getDiscoveryDeadline(startDate: Date): Date {
  const result = new Date(startDate);
  result.setDate(result.getDate() + DISCOVERY_CUTOFF_CALENDAR);
  return result;
}

export function getAllLitigationWorkflows(): WorkflowTemplate[] {
  return [
    DEMAND_LETTER_WORKFLOW,
    COMPLAINT_WORKFLOW,
    MOTION_RESPONSE_WORKFLOW,
    DISCOVERY_REQUEST_WORKFLOW,
  ];
}
