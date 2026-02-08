/**
 * CaseKeeper Workflow Engine - Tactics Playbook
 * Strategic guidance for common legal scenarios
 */

import type { TacticalPlaybook, SuggestedAction } from '../types';

/**
 * Complete tactics playbook
 */
export const TACTICS_PLAYBOOK: TacticalPlaybook = {
  id: 'foia-litigation-tactics',
  name: 'FOIA & Litigation Tactics Playbook',
  scenarios: [
    // =========================================================================
    // FOIA INITIAL REQUEST
    // =========================================================================
    {
      trigger: 'foia_request_filed',
      title: 'FOIA Request Filed',
      description: 'Initial FOIA request has been submitted',
      recommendedActions: [
        {
          sequence: 1,
          action: 'Send request via certified mail or FOIAonline',
          timing: 'Day 0',
          priority: 'critical',
        },
        {
          sequence: 2,
          action: 'Calendar 20 business day response deadline',
          timing: 'Day 1',
          priority: 'critical',
          notes: 'Federal FOIA: 20 business days. State varies.',
        },
        {
          sequence: 3,
          action: 'Calendar appeal deadline (typically 90 days)',
          timing: 'Day 1',
          priority: 'high',
          notes: 'Federal: 90 days from adverse determination',
        },
        {
          sequence: 4,
          action: 'Prepare rolling production tracker',
          timing: 'Day 1',
          priority: 'medium',
        },
        {
          sequence: 5,
          action: 'Send thank you/acknowledgment if agency requests clarification',
          timing: 'As needed',
          priority: 'high',
        },
      ],
      strategicNotes: [
        'Always use certified mail for paper requests - creates paper trail',
        'File via FOIAonline when available - automatic timestamp',
        'Include fee waiver request if applicable (often granted for public interest)',
        'Be specific but broad enough to capture relevant documents',
        'Request expedited processing if circumstances warrant',
        'Document every communication with agency',
      ],
    },

    // =========================================================================
    // NO RESPONSE SCENARIO
    // =========================================================================
    {
      trigger: 'foia_no_response',
      title: 'Agency Silent - No Response',
      description: 'Statutory deadline passed with no acknowledgment or production',
      recommendedActions: [
        {
          sequence: 1,
          action: 'Send formal follow-up letter referencing original request',
          timing: 'Day 1',
          priority: 'critical',
          template: 'foia_follow_up_formal',
        },
        {
          sequence: 2,
          action: 'Call agency FOIA office to confirm receipt',
          timing: 'Day 1-2',
          priority: 'high',
          notes: 'Get name of person spoken to, document call',
        },
        {
          sequence: 3,
          action: 'Escalate to agency head/Public Liaison',
          timing: 'Day 5 if no response to follow-up',
          priority: 'high',
        },
        {
          sequence: 4,
          action: 'File administrative appeal if delay constitutes adverse',
          timing: 'Day 10-15',
          priority: 'critical',
          notes: 'Unreasonable delay is appealable',
        },
        {
          sequence: 5,
          action: 'Calendar lawsuit deadline (typically 6 months)',
          timing: 'Immediately',
          priority: 'critical',
          notes: 'Clock starts from statutory deadline, not actual receipt',
        },
      ],
      strategicNotes: [
        'The "反訴原則" (exhaustion) means you MUST appeal before suing',
        'Document everything: calls, emails, letter confirmations',
        'FOIA allows for fee recovery if you prevail - track all costs',
        'Consider sending identical request to different agency component',
        'Sometimes "no response" means request was lost - resend with reference',
        'OGIS (Office of Government Ethics) can help with agency disputes',
      ],
    },

    // =========================================================================
    // PRIVILEGE OBJECTION
    // =========================================================================
    {
      trigger: 'privilege_objection',
      title: 'Privilege/Exemption Objection Received',
      description: 'Agency claims documents are exempt from disclosure',
      recommendedActions: [
        {
          sequence: 1,
          action: 'Request detailed Vaughn index explaining each exemption',
          timing: 'Within 5 business days',
          priority: 'critical',
          notes: 'Without Vaughn index, court cannot evaluate exemption',
        },
        {
          sequence: 2,
          action: 'Analyze exemption claims against case law',
          timing: 'Within 10 business days',
          priority: 'high',
        },
        {
          sequence: 3,
          action: 'Identify "segable" portions that must be released',
          timing: 'Within 10 business days',
          priority: 'high',
          notes: 'Agencies must release non-exempt portions',
        },
        {
          sequence: 4,
          action: 'Draft appeal focusing on weakest/most applicable exemptions',
          timing: 'Before 90-day deadline',
          priority: 'critical',
        },
        {
          sequence: 5,
          action: 'Request in camera review for contested documents',
          timing: 'With appeal',
          priority: 'medium',
        },
      ],
      strategicNotes: [
        'Exemption 5 (deliberative process) has narrow construction',
        'Glom v. DOJ: Courts skeptical of blanket exemption claims',
        'Focus on Exemption 7(E) - law enforcement sensitive info - often beatable',
        'Exemption 6 (privacy) requires balancing test - use it',
        'Request "segable release" in writing - creates waiver argument',
        'Track which exemptions they use repeatedly - pattern for challenge',
      ],
    },

    // =========================================================================
    // PARTIAL PRODUCTION
    // =========================================================================
    {
      trigger: 'partial_production',
      title: 'Partial Document Production',
      description: 'Some documents produced, with withholdings or redactions',
      recommendedActions: [
        {
          sequence: 1,
          action: 'Compare Vaughn index against received documents',
          timing: 'Within 5 business days',
          priority: 'critical',
        },
        {
          sequence: 2,
          action: 'Identify high-value documents that were withheld',
          timing: 'Within 5 business days',
          priority: 'high',
          notes: 'Focus appeals on documents that matter most',
        },
        {
          sequence: 3,
          action: 'Appeal specific withholdings with legal arguments',
          timing: 'Before deadline',
          priority: 'critical',
        },
        {
          sequence: 4,
          action: 'Request unredacted copies for judicial review',
          timing: 'With appeal',
          priority: 'medium',
        },
        {
          sequence: 5,
          action: 'Consider narrowing request if scope was too broad',
          timing: 'If first request failed',
          priority: 'low',
        },
      ],
      strategicNotes: [
        'Look for "线索" (clues) in redacted text - reveals context',
        'Publicly available documents can corroborate withheld info exists',
        'Request processing status: how many documents remain?',
        'Sometimes agencies produce "about" documents instead of "direct" - challenge',
        'Rolling productions: calendar when next batch due',
      ],
    },

    // =========================================================================
    // LITIGATION ESCALATION
    // =========================================================================
    {
      trigger: 'litigation_necessary',
      title: 'Escalate to Litigation',
      description: 'FOIA exhausted, lawsuit becomes necessary',
      recommendedActions: [
        {
          sequence: 1,
          action: 'Confirm administrative remedies exhausted',
          timing: 'Day 0',
          priority: 'critical',
          notes: 'MUST have appeal decision or unreasonable delay',
        },
        {
          sequence: 2,
          action: 'Calendar federal lawsuit deadline (6 years for federal)',
          timing: 'Day 1',
          priority: 'critical',
          notes: 'State deadlines vary - check specific jurisdiction',
        },
        {
          sequence: 3,
          action: 'Draft complaint focusing on key documents sought',
          timing: 'Week 1',
          priority: 'critical',
        },
        {
          sequence: 4,
          action: 'File complaint with request for production',
          timing: 'Week 1-2',
          priority: 'critical',
        },
        {
          sequence: 5,
          action: 'Serve complaint on agency counsel',
          timing: 'After filing',
          priority: 'high',
        },
        {
          sequence: 6,
          action: 'Prepare discovery requests (RFAs, RFPs)',
          timing: 'Post-service',
          priority: 'high',
        },
      ],
      strategicNotes: [
        'EEPA: Equal Access to Justice Act provides attorney fee recovery',
        'Discovery in FOIA cases is limited - focus on Vaughn index',
        'Agency often "reconsiders" once lawsuit filed - leverage this',
        'Consider joining with other requesters for similar requests',
        'Document your "public interest" argument for fee waiver',
        'Court often sets expedited briefing schedule',
      ],
    },

    // =========================================================================
    // FAVORABLE COURT RULING
    // =========================================================================
    {
      trigger: 'favorable_ruling',
      title: 'Court Orders Agency to Produce',
      description: 'Judge rules in your favor, orders document production',
      recommendedActions: [
        {
          sequence: 1,
          action: 'File written opinion in case record immediately',
          timing: 'Same day',
          priority: 'high',
        },
        {
          sequence: 2,
          action: 'Send ruling to agency counsel with cover letter',
          timing: 'Next business day',
          priority: 'critical',
        },
        {
          sequence: 3,
          action: 'Demand production with 10-day deadline',
          timing: 'With ruling',
          priority: 'critical',
        },
        {
          sequence: 4,
          action: 'Calendar compliance deadline with warning alerts',
          timing: 'Immediate',
          priority: 'critical',
        },
        {
          sequence: 5,
          action: 'Prepare fee petition if entitled',
          timing: 'After compliance',
          priority: 'high',
        },
        {
          sequence: 6,
          action: 'Prepare motion for contempt if deadline missed',
          timing: 'If deadline missed',
          priority: 'critical',
        },
      ],
      strategicNotes: [
        'Be professional but aggressive in enforcement',
        'Document all production requests and responses',
        'EEPA fees may include litigation costs',
        'If partial production, continue appealing withholdings',
        'Consider appellate timeline if agency may appeal',
        'Judge may retain jurisdiction for fee disputes',
      ],
    },

    // =========================================================================
    // SETTLEMENT/DISCUSSION
    // =========================================================================
    {
      trigger: 'settlement_discussion',
      title: 'Settlement or Resolution Discussion',
      description: 'Agency offers to settle or resolve the matter',
      recommendedActions: [
        {
          sequence: 1,
          action: 'Evaluate offer against case value and costs',
          timing: 'Within 3 business days',
          priority: 'high',
          notes: 'Factor in attorney fees, time, and document value',
        },
        {
          sequence: 2,
          action: 'Quantify total costs incurred (fees, time, expenses)',
          timing: 'Week 1',
          priority: 'high',
        },
        {
          sequence: 3,
          action: 'Present offer to client with recommendation',
          timing: 'Week 1',
          priority: 'high',
        },
        {
          sequence: 4,
          action: 'Negotiate improved terms if needed',
          timing: 'As needed',
          priority: 'medium',
        },
        {
          sequence: 5,
          action: 'Document settlement terms in writing',
          timing: 'Before finalizing',
          priority: 'critical',
        },
      ],
      strategicNotes: [
        'Settlement may include document production + fees',
        'Never agree to confidentiality without client approval',
        'Consider whether settlement forecloses future requests',
        'If agency admits wrongdoing, consider public statement',
        'Fee negotiations: always try to get full recovery',
      ],
    },
  ],
};

/**
 * Get playbook for a specific trigger
 */
export function getPlaybookScenario(trigger: string) {
  return TACTICS_PLAYBOOK.scenarios.find((s) => s.trigger === trigger);
}

/**
 * Get all recommended actions as flat list
 */
export function getPlaybookActions(
  trigger: string,
  options?: { priority?: string; limit?: number }
): SuggestedAction[] {
  const scenario = getPlaybookScenario(trigger);
  if (!scenario) return [];

  let actions = scenario.recommendedActions;

  if (options?.priority) {
    actions = actions.filter((a) => a.priority === options.priority);
  }

  if (options?.limit) {
    actions = actions.slice(0, options.limit);
  }

  return actions.map((a) => ({
    id: `${trigger}_${a.sequence}`,
    text: a.action,
    type: 'tactical' as const,
    priority: a.priority as SuggestedAction['priority'],
    timeline: a.timing,
    notes: a.notes,
  }));
}

/**
 * Format playbook scenario for human-readable output
 */
export function formatPlaybookScenario(trigger: string): string {
  const scenario = getPlaybookScenario(trigger);
  if (!scenario) return 'No playbook found for this scenario.';

  const actionsList = scenario.recommendedActions
    .map(
      (a) =>
        `**${a.sequence}. ${a.action}**\n   └─ When: ${a.timing} | Priority: ${a.priority}${
          a.notes ? `\n     └─ Note: ${a.notes}` : ''
        }`
    )
    .join('\n\n');

  return `
═══════════════════════════════════════════════════════════
${scenario.title.toUpperCase()}
═══════════════════════════════════════════════════════════

${scenario.description}

───────────────────────────────────────────────────────────
RECOMMENDED ACTIONS
───────────────────────────────────────────────────────────
${actionsList}

───────────────────────────────────────────────────────────
STRATEGIC NOTES
───────────────────────────────────────────────────────────
${scenario.strategicNotes.map((n) => `• ${n}`).join('\n')}
`;
}
