/**
 * CaseKeeper Workflow Engine - Cross-Case Logic
 * Handles escalation paths and case linking between FOIA and litigation
 */

import type { CrossCaseTrigger, EscalationPath, SuggestedAction } from '../types';

// ============================================================================
// Cross-Case Triggers
// ============================================================================

export const CROSS_CASE_TRIGGERS: CrossCaseTrigger[] = [
  {
    event: 'foia_exhausted',
    action: 'create_case',
    // In real implementation, would include metadata for new case creation
  },
  {
    event: 'lawsuit_warranted',
    action: 'suggest_counsel',
  },
  {
    event: 'settlement_discussion',
    action: 'link_case',
  },
];

// ============================================================================
// Escalation Paths Registry
// ============================================================================

export const ESCALATION_PATHS: EscalationPath[] = [
  // FOIA → Litigation Escalation
  {
    id: 'foia_to_litigation_delay',
    trigger: 'no_response_days',
    targetCategory: 'litigation',
    suggestedDocuments: ['complaint_civil', 'demand_letter'],
    tactics: [
      {
        id: 'escalation_tactic_1',
        text: 'FOIA administrative remedies exhausted',
        type: 'tactical',
        priority: 'critical',
        timeline: 'File within statutory deadline',
      },
      {
        id: 'escalation_tactic_2',
        text: 'Consider federal court venue',
        type: 'tactical',
        priority: 'high',
      },
    ],
  },
  {
    id: 'foia_to_litigation_denial',
    trigger: 'unfavorable_ruling',
    targetCategory: 'litigation',
    suggestedDocuments: ['complaint_civil'],
    tactics: [
      {
        id: 'litigation_tactic_1',
        text: 'File FOIA lawsuit within 6-month deadline',
        type: 'document',
        priority: 'critical',
      },
      {
        id: 'litigation_tactic_2',
        text: 'Include fee recovery request',
        type: 'tactical',
        priority: 'high',
      },
    ],
  },
  // Litigation Escalation
  {
    id: 'litigation_motion_practice',
    trigger: 'motion_filed',
    targetCategory: 'litigation',
    suggestedDocuments: ['response_brief', 'reply_brief'],
    tactics: [
      {
        id: 'motion_tactic_1',
        text: 'Calendar response deadline',
        type: 'calendar',
        priority: 'critical',
      },
      {
        id: 'motion_tactic_2',
        text: 'Research supporting case law',
        type: 'tactical',
        priority: 'high',
      },
    ],
  },
  {
    id: 'litigation_settlement',
    trigger: 'settlement_offer',
    targetCategory: 'litigation',
    suggestedDocuments: ['cover_letter'],
    tactics: [
      {
        id: 'settlement_tactic_1',
        text: 'Evaluate offer against litigation value',
        type: 'tactical',
        priority: 'immediate',
      },
      {
        id: 'settlement_tactic_2',
        text: 'Calculate total costs incurred',
        type: 'tactical',
        priority: 'high',
      },
      {
        id: 'settlement_tactic_3',
        text: 'Present to client with recommendation',
        type: 'tactical',
        priority: 'high',
      },
    ],
  },
];

// ============================================================================
// Cross-Case Strategy Functions
// ============================================================================

/**
 * Determine if case should escalate
 */
export function shouldEscalate(
  sourceCategory: string,
  trigger: string,
  _context?: {
    daysElapsed?: number;
    unfavorableRuling?: boolean;
    settlementOffer?: boolean;
  }
): boolean {
  switch (sourceCategory) {
    case 'foia':
      if (trigger === 'no_response_days' && (context?.daysElapsed ?? 0) > 20) {
        return true;
      }
      if (trigger === 'unfavorable_ruling' && context?.unfavorableRuling) {
        return true;
      }
      break;
    case 'litigation':
      if (trigger === 'motion_filed') {
        return true;
      }
      if (trigger === 'settlement_offer' && context?.settlementOffer) {
        return true;
      }
      break;
  }
  return false;
}

/**
 * Get escalation path for given trigger
 */
export function getEscalationPath(trigger: string): EscalationPath | undefined {
  return ESCALATION_PATHS.find((path) => path.trigger === trigger);
}

/**
 * Get all escalation paths for a category
 */
export function getEscalationPathsForCategory(category: string): EscalationPath[] {
  return ESCALATION_PATHS.filter(
    (path) => path.targetCategory === category || path.trigger.includes(category)
  );
}

/**
 * Generate cross-case recommendations
 */
export function generateCrossCaseRecommendations(
  sourceCaseType: string,
  trigger: string,
  options?: {
    includeTactics?: boolean;
    includeDocuments?: boolean;
  }
): {
  targetCategory: string;
  suggestedActions: SuggestedAction[];
  recommendedNextSteps: string[];
} {
  const path = getEscalationPath(trigger);

  if (!path) {
    return {
      targetCategory: 'litigation',
      suggestedActions: [],
      recommendedNextSteps: [
        'Assess current case status',
        'Evaluate escalation options',
        'Consult with counsel if needed',
      ],
    };
  }

  const actions: SuggestedAction[] = [];

  if (options?.includeDocuments && path.suggestedDocuments) {
    path.suggestedDocuments.forEach((docType) => {
      actions.push({
        id: `escalate_${docType}`,
        text: `Prepare ${docType.replace(/_/g, ' ')}`,
        type: 'document',
        priority: 'high',
        timeline: 'Within 1 week',
      });
    });
  }

  if (options?.includeTactics) {
    actions.push(...path.tactics);
  }

  return {
    targetCategory: path.targetCategory,
    suggestedActions: actions,
    recommendedNextSteps: [
      `Escalate to ${path.targetCategory} case management`,
      'Document escalation rationale',
      'Calendar new deadlines',
      'Notify relevant parties',
    ],
  };
}

// ============================================================================
// Case Linking Logic
// ============================================================================

export interface CaseLink {
  sourceCaseId: string;
  targetCaseId: string;
  linkType: 'escalation' | 'related' | 'predecessor' | 'successor';
  reason: string;
  createdAt: Date;
}

export interface CaseLinkSuggestion {
  suggestedLinkType: CaseLink['linkType'];
  reason: string;
  targetCaseType: string;
}

/**
 * Suggest case linking based on document and trigger
 */
export function suggestCaseLink(
  documentType: string,
  trigger: string
): CaseLinkSuggestion | null {
  // FOIA → Litigation suggestions
  if (documentType.startsWith('foia')) {
    if (trigger === 'no_response' || trigger === 'objection') {
      return {
        suggestedLinkType: 'predecessor',
        reason: 'FOIA request unresolved, may warrant litigation',
        targetCaseType: 'litigation',
      };
    }
    if (trigger === 'appeal_denied') {
      return {
        suggestedLinkType: 'predecessor',
        reason: 'FOIA appeal denied, litigation may be necessary',
        targetCaseType: 'litigation',
      };
    }
  }

  // Demand → Litigation suggestions
  if (documentType === 'demand_letter' && trigger === 'rejection') {
    return {
      suggestedLinkType: 'predecessor',
      reason: 'Demand rejected, litigation likely needed',
      targetCaseType: 'litigation',
    };
  }

  // Settlement linking
  if (trigger === 'settlement_offer') {
    return {
      suggestedLinkType: 'related',
      reason: 'Settlement discussion in active matter',
      targetCaseType: 'settlement',
    };
  }

  return null;
}

/**
 * Generate case link summary
 */
export function formatCaseLinkSuggestion(suggestion: CaseLinkSuggestion): string {
  return `
═══════════════════════════════════════════
CASE LINK SUGGESTION
═══════════════════════════════════════════

Link Type: ${suggestion.suggestedLinkType.toUpperCase()}
Target Type: ${suggestion.targetCaseType}

Reason: ${suggestion.reason}

Recommended Actions:
1. Create new case or link to existing ${suggestion.targetCaseType} case
2. Transfer relevant documents
3. Calendar new deadlines
4. Notify all parties
`;
}

// ============================================================================
// Shared Workflow Utilities
// ============================================================================

export function getJurisdictionDeadline(
  jurisdiction: string,
  documentType: string,
  startDate: Date
): Date {
  const result = new Date(startDate);
  let additionalDays = 0;

  // Simplified jurisdiction rules - would be more comprehensive in production
  const jurisdictionRules: Record<string, Record<string, number>> = {
    federal: {
      foia_response: 20,
      foia_appeal: 90,
      motion_response: 14,
      complaint_answer: 21,
    },
    california: {
      foia_response: 30,
      motion_response: 14,
      complaint_answer: 30,
    },
    new_york: {
      foia_response: 20,
      motion_response: 14,
      complaint_answer: 20,
    },
  };

  const rules = jurisdictionRules[jurisdiction] || jurisdictionRules.federal;
  additionalDays = rules[documentType] || 21;

  result.setDate(result.getDate() + additionalDays);
  return result;
}
