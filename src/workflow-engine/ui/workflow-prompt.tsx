/**
 * CaseKeeper Workflow Engine - In-App Prompts
 * Contextual suggestions displayed when creating documents or logging responses
 */

import type { SuggestedAction, ActiveWorkflow, WorkflowTemplate } from '../types';
import { getResponseConfig } from '../core/response-handler';
import { getPlaybookActions, getPlaybookScenario } from '../core/tactics-playbook';
import { calculateDeadline } from '../core/workflow-core';

// ============================================================================
// Prompt Types
// ============================================================================

type PromptContext = 'document_creation' | 'response_logged' | 'deadline_approaching' | 'step_completion';

interface PromptConfig {
  title: string;
  priority: 'high' | 'medium' | 'low';
  actions: SuggestedAction[];
  tacticalGuidance?: string[];
  deadlineWarning?: string;
}

// ============================================================================
// In-App Prompt Generator
// ============================================================================

export class WorkflowPrompt {
  context: PromptContext;
  documentType?: string;
  responseType?: string;
  workflow?: ActiveWorkflow;

  constructor(context: PromptContext) {
    this.context = context;
  }

  /**
   * Generate prompt for document creation
   */
  generateDocumentCreationPrompt(documentType: string): PromptConfig {
    const actions = getPlaybookActions(documentType, { priority: 'immediate', limit: 3 });
    const scenario = getPlaybookScenario(documentType);

    return {
      title: `📄 New ${documentType.replace(/_/g, ' ')} Created`,
      priority: 'high',
      actions: [
        {
          id: 'calendar_deadline',
          text: 'Calendar key deadlines',
          type: 'calendar',
          priority: 'immediate',
          timeline: 'Today',
        },
        ...actions.slice(0, 2),
      ],
      tacticalGuidance: scenario?.strategicNotes.slice(0, 3),
      deadlineWarning: 'Track all deadlines in calendar',
    };
  }

  /**
   * Generate prompt when response is logged
   */
  generateResponsePrompt(responseType: string, documentType?: string): PromptConfig {
    const responseConfig = getResponseConfig(responseType as any);
    const scenario = getPlaybookScenario(responseType);
    const playbookActions = documentType
      ? getPlaybookActions(documentType, { limit: 3 })
      : [];

    const allActions = [...responseConfig.newActions, ...playbookActions];

    return {
      title: `📬 Response: ${responseType.replace(/_/g, ' ')}`,
      priority: 'high',
      actions: allActions.slice(0, 5),
      tacticalGuidance: scenario?.strategicNotes.slice(0, 2),
      deadlineWarning: 'Prioritize immediate actions',
    };
  }

  /**
   * Generate prompt for approaching deadline
   */
  generateDeadlinePrompt(
    stepDescription: string,
    daysUntilDeadline: number,
    documentType: string
  ): PromptConfig {
    const urgency = daysUntilDeadline <= 3 ? 'critical' : daysUntilDeadline <= 7 ? 'high' : 'medium';
    const playbookActions = getPlaybookActions(documentType, { priority: 'immediate', limit: 3 });

    return {
      title: `⚠️ Deadline Approaching: ${stepDescription}`,
      priority: urgency as PromptConfig['priority'],
      actions: [
        {
          id: 'assess_status',
          text: 'Assess completion status',
          type: 'alert',
          priority: 'immediate',
          timeline: daysUntilDeadline === 0 ? 'Today' : `${daysUntilDeadline} days`,
        },
        {
          id: 'prepare_action',
          text: 'Prepare required action',
          type: 'document',
          priority: urgency as SuggestedAction['priority'],
          timeline: 'Before deadline',
        },
        ...playbookActions,
      ],
      tacticalGuidance: [
        `Deadline in ${daysUntilDeadline} days - prioritize this action`,
        'Document all progress in case record',
        'Escalate if assistance needed',
      ],
      deadlineWarning: daysUntilDeadline === 0 ? 'DUE TODAY' : `Due in ${daysUntilDeadline} days`,
    };
  }

  /**
   * Generate prompt for step completion
   */
  generateStepCompletionPrompt(
    completedStep: string,
    nextStep: string,
    documentType: string
  ): PromptConfig {
    const playbookActions = getPlaybookActions(nextStep, { limit: 3 });

    return {
      title: `✅ Step Complete: ${completedStep}`,
      priority: 'medium',
      actions: [
        {
          id: 'advance_workflow',
          text: `Advance to: ${nextStep}`,
          type: 'tactical',
          priority: 'soon',
          timeline: 'Within 3 business days',
        },
        ...playbookActions,
      ],
      tacticalGuidance: [
        'Document completion in case record',
        'Update timeline with actual completion date',
        'Review next step requirements',
      ],
    };
  }

  /**
   * Render prompt as UI-ready format
   */
  render(config: PromptConfig): {
    title: string;
    priority: string;
    actions: { text: string; priority: string; timeline?: string }[];
    guidance: string[];
    warning: string | undefined;
  } {
    return {
      title: config.title,
      priority: config.priority,
      actions: config.actions.map((a) => ({
        text: a.text,
        priority: a.priority,
        timeline: a.timeline,
      })),
      guidance: config.tacticalGuidance || [],
      warning: config.deadlineWarning,
    };
  }
}

// ============================================================================
// Quick Prompt Factory
// ============================================================================

export function createPrompt(context: PromptContext): WorkflowPrompt {
  return new WorkflowPrompt(context);
}

// ============================================================================
// Common Prompt Templates
// ============================================================================

export const PROMPT_TEMPLATES = {
  foiaRequestCreated: (requestType: string): PromptConfig => ({
    title: '📄 FOIA Request Submitted',
    priority: 'high',
    actions: [
      {
        id: 'confirm_receipt',
        text: 'Confirm agency received request',
        type: 'document',
        priority: 'soon',
        timeline: 'Within 5 business days',
      },
      {
        id: 'calendar_deadline',
        text: 'Calendar 20-day response deadline',
        type: 'calendar',
        priority: 'immediate',
      },
      {
        id: 'calendar_appeal',
        text: 'Calendar 90-day appeal deadline',
        type: 'calendar',
        priority: 'immediate',
      },
    ],
    tacticalGuidance: [
      'Use certified mail for paper requests',
      'File via FOIAonline when available',
      'Request expedited processing if warranted',
    ],
    deadlineWarning: 'Track response deadline',
  }),

  foiaNoResponse: (daysElapsed: number): PromptConfig => ({
    title: '⚠️ No Response from Agency',
    priority: daysElapsed > 25 ? 'critical' : 'high',
    actions: [
      {
        id: 'send_follow_up',
        text: 'Send formal follow-up letter',
        type: 'document',
        priority: 'immediate',
        timeline: 'Today',
      },
      {
        id: 'call_foia',
        text: 'Call agency FOIA office',
        type: 'tactical',
        priority: 'immediate',
        timeline: 'Today',
      },
      {
        id: 'escalate',
        text: 'Escalate to Public Liaison',
        type: 'document',
        priority: 'soon',
        timeline: 'If no response in 5 days',
      },
    ],
    tacticalGuidance: [
      'Document all attempts to contact agency',
      'The silence may indicate lost request - resend',
      'Begin preparing administrative appeal',
    ],
    deadlineWarning: daysElapsed > 20 ? 'Past statutory deadline' : `${20 - daysElapsed} days until deadline`,
  }),

  foiaObjection: (exemption: string): PromptConfig => ({
    title: `📬 Agency Objection: ${exemption}`,
    priority: 'high',
    actions: [
      {
        id: 'request_vaughn',
        text: 'Request detailed Vaughn index',
        type: 'document',
        priority: 'immediate',
        timeline: 'Within 5 days',
      },
      {
        id: 'analyze_exemption',
        text: 'Analyze exemption applicability',
        type: 'tactical',
        priority: 'immediate',
        timeline: 'Within 10 days',
      },
      {
        id: 'prepare_appeal',
        text: 'Prepare administrative appeal',
        type: 'document',
        priority: 'high',
        timeline: 'Before 90-day deadline',
      },
    ],
    tacticalGuidance: [
      'Request agency provide unredacted copies for in camera review',
      'Focus on exemptions with weakest case law support',
      'Glom v. DOJ establishes good precedent for challenging exemptions',
    ],
    deadlineWarning: '90-day appeal deadline approaching',
  }),

  litigationMotionReceived: (motionType: string, deadline: Date): PromptConfig => ({
    title: `📬 Motion Received: ${motionType}`,
    priority: 'critical',
    actions: [
      {
        id: 'calendar_deadline',
        text: `Response due: ${deadline.toLocaleDateString()}`,
        type: 'calendar',
        priority: 'immediate',
      },
      {
        id: 'analyze_motion',
        text: 'Analyze motion arguments',
        type: 'tactical',
        priority: 'immediate',
        timeline: 'Within 3 days',
      },
      {
        id: 'research',
        text: 'Research supporting case law',
        type: 'tactical',
        priority: 'high',
        timeline: 'Within 7 days',
      },
      {
        id: 'draft_response',
        text: 'Draft opposition',
        type: 'document',
        priority: 'high',
        timeline: '5 days before deadline',
      },
    ],
    tacticalGuidance: [
      'Calendar deadline immediately upon receipt',
      'Meet and confer before filing if appropriate',
      'Document all case law supporting opposition',
    ],
    deadlineWarning: `Due ${Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days`,
  }),

  settlementOffer: (amount: string): PromptConfig => ({
    title: '💰 Settlement Offer Received',
    priority: 'high',
    actions: [
      {
        id: 'evaluate',
        text: 'Evaluate offer against case value',
        type: 'tactical',
        priority: 'immediate',
        timeline: 'Within 5 days',
      },
      {
        id: 'calculate_costs',
        text: 'Calculate total litigation costs',
        type: 'tactical',
        priority: 'high',
        timeline: 'Within 3 days',
      },
      {
        id: 'client_review',
        text: 'Present to client with recommendation',
        type: 'tactical',
        priority: 'high',
        timeline: 'Within 1 week',
      },
    ],
    tacticalGuidance: [
      'Consider risk-adjusted value of continuing litigation',
      'Factor in time, stress, and uncertainty',
      'EEPA may provide fee recovery - calculate potential',
    ],
    deadlineWarning: 'Respond before any stated deadline',
  }),
};

// ============================================================================
// UI Rendering Helpers
// ============================================================================

export function renderPromptCard(config: PromptConfig): string {
  const priorityIcon = {
    critical: '🔴',
    high: '🟠',
    medium: '🟡',
    low: '🟢',
  }[config.priority];

  const actionsList = config.actions
    .map(
      (a) =>
        `• **${a.text}** ${a.timeline ? `[${a.timeline}]` : ''}`
    )
    .join('\n');

  const guidanceList = (config.tacticalGuidance || [])
    .map((g) => `  → ${g}`)
    .join('\n');

  return `
${priorityIcon} **${config.title}**

**Priority:** ${config.priority.toUpperCase()}${config.deadlineWarning ? `\n**WARNING:** ${config.deadlineWarning}` : ''}

**Actions:**
${actionsList}

${config.tacticalGuidance ? `**Strategic Guidance:**\n${guidanceList}` : ''}
`;
}

export function formatPromptForDisplay(config: PromptConfig): {
  header: string;
  body: string;
  footer: string;
} {
  return {
    header: `⚡ ${config.title}`,
    body: config.actions.map((a) => `• ${a.text}`).join('\n'),
    footer: config.tacticalGuidance?.[0] || '',
  };
}
