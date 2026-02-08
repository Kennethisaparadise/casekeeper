/**
 * CaseKeeper Workflow Engine - Response Handler
 * Maps incoming responses to workflow actions and strategic guidance
 */

import type {
  ResponseMap,
  SuggestedAction,
  TacticalScenario,
  TacticalAction,
} from '../types';

/**
 * Default response mappings for document workflows
 */
export const DEFAULT_RESPONSE_MAP: ResponseMap = {
  production_complete: {
    nextSteps: ['review_received', 'log_documents'],
    newActions: [
      {
        id: 'review_production',
        text: 'Review received documents for relevance and completeness',
        type: 'document',
        priority: 'soon',
        timeline: 'Within 5 business days',
        notes: 'Check for Vaughn index, search for key terms',
      },
      {
        id: 'file_record',
        text: 'File documents in case record',
        type: 'calendar',
        priority: 'when_due',
        timeline: 'Within 10 business days',
      },
    ],
  },
  production_partial: {
    nextSteps: ['review_partial', 'assess_exemptions', 'follow_up'],
    newActions: [
      {
        id: 'assess_exemptions',
        text: 'Review exemption claims and identify appealable items',
        type: 'tactical',
        priority: 'immediate',
        timeline: 'Within 3 business days',
        notes: 'Focus on improperly applied exemptions',
      },
      {
        id: 'draft_appeal',
        text: 'Draft appeal for withheld documents',
        type: 'document',
        priority: 'soon',
        timeline: 'Within statutory deadline',
      },
    ],
  },
  no_response: {
    nextSteps: ['send_follow_up', 'assess_appeal'],
    newActions: [
      {
        id: 'send_follow_up',
        text: 'Send follow-up letter demanding response',
        type: 'document',
        priority: 'immediate',
        timeline: 'Day 1',
        notes: 'Reference original request and statutory deadline',
      },
      {
        id: 'calendar_deadline',
        text: 'Calendar statutory deadline for lawsuit',
        type: 'calendar',
        priority: 'immediate',
        notes: 'Usually 6 months for federal FOIA appeals',
      },
    ],
  },
  objection: {
    nextSteps: ['assess_objection', 'draft_response', 'consider_motion'],
    newActions: [
      {
        id: 'assess_objection',
        text: 'Analyze legal basis for objection',
        type: 'tactical',
        priority: 'immediate',
        notes: 'Compare against precedent and statutory language',
      },
      {
        id: 'draft_response',
        text: 'Draft response to objection',
        type: 'document',
        priority: 'soon',
        timeline: 'Before deadline',
      },
    ],
  },
  extension_granted: {
    nextSteps: ['acknowledge_extension', 'reset_timeline'],
    newActions: [
      {
        id: 'acknowledge_extension',
        text: 'Send acknowledgment of extension',
        type: 'document',
        priority: 'soon',
        timeline: 'Within 3 business days',
      },
      {
        id: 'reset_deadline',
        text: 'Update case timeline with new deadline',
        type: 'calendar',
        priority: 'immediate',
        notes: 'Mark new response date on calendar',
      },
    ],
  },
  extension_denied: {
    nextSteps: ['accelerate_review', 'escalate_if_needed'],
    newActions: [
      {
        id: 'accelerate_review',
        text: 'Proceed as if deadline unchanged',
        type: 'tactical',
        priority: 'immediate',
        notes: 'Do not grant additional time',
      },
      {
        id: 'prepare_appeal',
        text: 'Prepare to file appeal or lawsuit immediately',
        type: 'tactical',
        priority: 'soon',
        timeline: 'Within statutory window',
      },
    ],
  },
  motion_filed: {
    nextSteps: ['review_motion', 'draft_response', 'calendar_deadline'],
    newActions: [
      {
        id: 'calendar_response',
        text: 'Calendar motion response deadline',
        type: 'calendar',
        priority: 'immediate',
        notes: 'Usually 10-21 days depending on jurisdiction',
      },
      {
        id: 'review_motion',
        text: 'Analyze motion arguments and precedents',
        type: 'tactical',
        priority: 'immediate',
        notes: 'Identify key arguments to rebut',
      },
    ],
  },
  ruling_favorable: {
    nextSteps: ['document_ruling', 'enforce_order', 'assess_next'],
    newActions: [
      {
        id: 'document_ruling',
        text: 'File ruling in case record with notes',
        type: 'document',
        priority: 'soon',
      },
      {
        id: 'send_enforcement',
        text: 'Send ruling to opposing party with demand letter',
        type: 'document',
        priority: 'soon',
        timeline: 'Within 10 days',
      },
    ],
  },
  ruling_unfavorable: {
    nextSteps: ['assess_appeal', 'consider_reconsideration', 'plan_next'],
    newActions: [
      {
        id: 'assess_appeal',
        text: 'Evaluate grounds for appeal',
        type: 'tactical',
        priority: 'immediate',
        notes: 'Deadline usually 30 days',
      },
      {
        id: 'draft_notice',
        text: 'Draft notice of appeal if warranted',
        type: 'document',
        priority: 'soon',
      },
    ],
  },
  settlement_offer: {
    nextSteps: ['evaluate_offer', 'client_review', 'negotiate_or_reject'],
    newActions: [
      {
        id: 'evaluate_settlement',
        text: 'Evaluate offer against case value',
        type: 'tactical',
        priority: 'soon',
        notes: 'Consider costs, risks, and timeline',
      },
      {
        id: 'client_consultation',
        text: 'Present offer to client with recommendation',
        type: 'tactical',
        priority: 'soon',
      },
    ],
  },
};

/**
 * Get response configuration
 */
export function getResponseConfig(
  responseType: keyof typeof DEFAULT_RESPONSE_MAP
): ResponseMap[typeof responseType] {
  return (
    DEFAULT_RESPONSE_MAP[responseType] || {
      nextSteps: ['assess_response'],
      newActions: [
        {
          id: 'generic_review',
          text: 'Review response and determine next steps',
          type: 'tactical',
          priority: 'soon',
        },
      ],
    }
  );
}

// ============================================================================
// Tactical Scenarios
// ============================================================================

export const TACTICAL_SCENARIOS: TacticalScenario[] = [
  {
    trigger: 'no_response',
    title: 'Silence from Agency',
    description: 'The agency has not responded within statutory timeframes',
    recommendedActions: [
      {
        sequence: 1,
        action: 'Send formal follow-up letter',
        timing: 'Day 1 of no response',
        template: 'foia_follow_up_1',
        priority: 'critical',
      },
      {
        sequence: 2,
        action: 'Calendar appeal deadline',
        timing: 'Immediately',
        priority: 'critical',
      },
      {
        sequence: 3,
        action: 'Prepare interagency appeal',
        timing: '20 days before deadline',
        priority: 'high',
      },
      {
        sequence: 4,
        action: 'File FOIA lawsuit if needed',
        timing: '30 days before statutory deadline',
        priority: 'high',
      },
    ],
    strategicNotes: [
      'Track every communication meticulously',
      'Use certified mail for all follow-ups',
      'Document date of initial request and all subsequent contacts',
      'Consider sending to multiple agency offices simultaneously',
    ],
  },
  {
    trigger: 'objection',
    title: 'Privilege/Exemption Objection',
    description: 'Agency claims documents are exempt from disclosure',
    recommendedActions: [
      {
        sequence: 1,
        action: 'Request detailed Vaughn index',
        timing: 'Within 5 business days',
        priority: 'high',
      },
      {
        sequence: 2,
        action: 'Analyze exemption applicability',
        timing: 'Within 10 business days',
        priority: 'high',
      },
      {
        sequence: 3,
        action: 'Draft appeal focusing on weakest exemptions',
        timing: 'Before deadline',
        priority: 'critical',
      },
      {
        sequence: 4,
        action: 'Consider in camera review request',
        timing: 'With appeal',
        priority: 'medium',
      },
    ],
    strategicNotes: [
      'Focus on exemptions that are commonly overturned',
      'Glom v. Department of Justice establishes good precedent',
      'Request that agency provide unredacted copies for judicial review',
    ],
  },
  {
    trigger: 'partial_production',
    title: 'Partial Document Production',
    description: 'Some documents produced, some withheld or redacted',
    recommendedActions: [
      {
        sequence: 1,
        action: 'Review redacted portions for appeal potential',
        timing: 'Within 5 business days',
        priority: 'high',
      },
      {
        sequence: 2,
        action: 'Appeal specifically identified withholdings',
        timing: 'Before deadline',
        priority: 'critical',
      },
      {
        sequence: 3,
        action: 'Request unredacted copies under seal',
        timing: 'With appeal',
        priority: 'medium',
      },
    ],
    strategicNotes: [
      'Look for clues in redacted text that suggest improper withholding',
      'Compare with publicly available documents for context',
      'Focus on high-value documents for appeal',
    ],
  },
  {
    trigger: 'favorable_ruling',
    title: 'Court Ruling in Your Favor',
    description: 'Judge orders agency to produce documents',
    recommendedActions: [
      {
        sequence: 1,
        action: 'File written opinion in case record',
        timing: 'Same day',
        priority: 'high',
      },
      {
        sequence: 2,
        action: 'Send copy of ruling to agency counsel',
        timing: 'Next business day',
        priority: 'critical',
      },
      {
        sequence: 3,
        action: 'Demand production within 10 days',
        timing: 'With ruling copy',
        priority: 'critical',
      },
      {
        sequence: 4,
        action: 'Calendar deadline for compliance',
        timing: 'Immediately',
        priority: 'high',
      },
      {
        sequence: 5,
        action: 'Prepare contempt motion if needed',
        timing: 'If deadline missed',
        priority: 'high',
      },
    ],
    strategicNotes: [
      'Be aggressive but professional in enforcement',
      'Document every production request',
      'Consider fee petition if eligible',
    ],
  },
];

/**
 * Get tactical scenario by trigger
 */
export function getScenario(trigger: string): TacticalScenario | undefined {
  return TACTICAL_SCENARIOS.find((s) => s.trigger === trigger);
}

/**
 * Format tactical scenario for display
 */
export function formatScenario(scenario: TacticalScenario): string {
  const actions = scenario.recommendedActions
    .map(
      (a) =>
        `[${a.sequence}] ${a.action}\n    When: ${a.timing}\n    Priority: ${a.priority}`
    )
    .join('\n\n');

  return `
## ${scenario.title}

${scenario.description}

### Recommended Actions:
${actions}

### Strategic Notes:
${scenario.strategicNotes.map((n) => `- ${n}`).join('\n')}
`;
}
