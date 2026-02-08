/**
 * CaseKeeper Workflow Engine - UI Components
 * Workflow Guide Panel Component
 */

import type { WorkflowTemplate, TacticalScenario } from '../types';
import { formatPlaybookScenario } from '../core/tactics-playbook';
import { getFoiaWorkflow, getAllFoiaWorkflows } from '../case-types/foia/foia-workflows';
import { getLitigationWorkflow, getAllLitigationWorkflows } from '../case-types/litigation/litigation-workflows';
import { getScenario } from '../core/response-handler';

// ============================================================================
// Component Props
// ============================================================================

interface WorkflowGuideProps {
  documentType?: string;
  caseType?: 'foia' | 'litigation';
  trigger?: string;
  showTactics?: boolean;
  showTimeline?: boolean;
}

interface WorkflowGuideState {
  selectedCategory: 'foia' | 'litigation' | 'all';
  selectedWorkflow?: WorkflowTemplate;
  selectedScenario?: TacticalScenario;
  timeline: TimelineViewItem[];
}

interface TimelineViewItem {
  step: string;
  expectedDate: string;
  actions: string[];
  status: 'pending' | 'active' | 'completed' | 'overdue';
}

// ============================================================================
// Workflow Guide View
// ============================================================================

export class WorkflowGuide {
  props: WorkflowGuideProps;
  state: WorkflowGuideState;

  constructor(props: WorkflowGuideProps = {}) {
    this.props = props;
    this.state = {
      selectedCategory: props.caseType || 'all',
      timeline: [],
    };

    if (props.documentType) {
      this.loadWorkflow(props.documentType);
    }
  }

  /**
   * Load workflow by document type
   */
  loadWorkflow(documentType: string): WorkflowTemplate | null {
    let workflow: WorkflowTemplate | null = null;

    // Try FOIA workflows first
    workflow = getFoiaWorkflow(documentType as any);

    // Try litigation workflows
    if (!workflow) {
      workflow = getLitigationWorkflow(documentType);
    }

    if (workflow) {
      this.state.selectedWorkflow = workflow;
    }

    return workflow;
  }

  /**
   * Load tactical scenario by trigger
   */
  loadScenario(trigger: string): TacticalScenario | null {
    const scenario = getScenario(trigger);
    if (scenario) {
      this.state.selectedScenario = scenario;
    }
    return scenario || null;
  }

  /**
   * Render workflow guide as structured output
   */
  render(): string {
    let output = '';

    // Header
    output += this.renderHeader();

    // Workflow steps
    if (this.state.selectedWorkflow) {
      output += this.renderWorkflow();
    }

    // Tactical scenario
    if (this.state.selectedScenario && this.props.showTactics !== false) {
      output += this.renderScenario();
    }

    // Timeline view
    if (this.props.showTimeline && this.state.timeline.length > 0) {
      output += this.renderTimeline();
    }

    return output;
  }

  private renderHeader(): string {
    const categoryLabels: Record<string, string> = {
      foia: '📄 FOIA Requests & Appeals',
      litigation: '⚖️ Litigation & Court',
      all: '📋 All Workflows',
    };

    return `
═══════════════════════════════════════════════════════════════════
${categoryLabels[this.state.selectedCategory]}
═══════════════════════════════════════════════════════════════════
`;
  }

  private renderWorkflow(): string {
    const workflow = this.state.selectedWorkflow;
    if (!workflow) return '';

    let output = `
───────────────────────────────────────────────────────────
WORKFLOW: ${workflow.name.toUpperCase()}
───────────────────────────────────────────────────────────
${workflow.description}

`;

    // Initial step
    output += `📌 INITIAL STEP: ${workflow.initialStep.description}
`;
    output += `   Timing: ${workflow.initialStep.timingDays} ${workflow.initialStep.timingType} days
`;
    output += `   Deadline Warning: ${workflow.initialStep.deadlineWarningDays} days before
`;

    if (workflow.initialStep.suggestedActions.length > 0) {
      output += `   Suggested Actions:
${workflow.initialStep.suggestedActions.map((a) => `      • ${a.text}`).join('\n')}
`;
    }

    // Response map summary
    const responseCount = Object.keys(workflow.responseMap).length;
    output += `
   📊 Response Paths: ${responseCount} possible responses
`;

    // Escalation paths
    if (workflow.escalationPaths.length > 0) {
      output += `
   🔄 Escalation Paths:
${workflow.escalationPaths.map((e) => `      • ${e.trigger} → ${e.targetCategory}`).join('\n')}
`;
    }

    return output;
  }

  private renderScenario(): string {
    if (!this.state.selectedScenario) return '';

    return `
═══════════════════════════════════════════════════════════════════
TACTICAL SCENARIO
═══════════════════════════════════════════════════════════════════

${formatPlaybookScenario(this.state.selectedScenario.trigger)}
`;
  }

  private renderTimeline(): string {
    if (this.state.timeline.length === 0) return '';

    let output = `
───────────────────────────────────────────────────────────
TIMELINE VIEW
───────────────────────────────────────────────────────────
`;

    this.state.timeline.forEach((item, index) => {
      const statusIcon = {
        pending: '⏳',
        active: '▶️',
        completed: '✅',
        overdue: '⚠️',
      }[item.status];

      output += `
${index + 1}. ${statusIcon} ${item.step}
   Expected: ${item.expectedDate}
   Actions: ${item.actions.join(', ')}
`;
    });

    return output;
  }
}

// ============================================================================
// Workflow Guide Factory
// ============================================================================

export function createWorkflowGuide(
  documentType?: string,
  options?: {
    caseType?: 'foia' | 'litigation';
    includeTactics?: boolean;
    includeTimeline?: boolean;
  }
): WorkflowGuide {
  const guide = new WorkflowGuide({
    documentType,
    caseType: options?.caseType,
    showTactics: options?.includeTactics,
    showTimeline: options?.includeTimeline,
  });

  if (documentType) {
    guide.loadWorkflow(documentType);
  }

  return guide;
}

// ============================================================================
// Quick Reference Functions
// ============================================================================

export function getQuickReference(category: 'foia' | 'litigation'): string {
  if (category === 'foia') {
    return `
📋 FOIA QUICK REFERENCE
═══════════════════════════════════════

RESPONSE TIMELINES:
• Initial Response: 20 business days
• Expedited Processing: 10 days
• Administrative Appeal: 90 days
• Lawsuit Deadline: 6 months from appeal denial

KEY DEADLINES TO TRACK:
1. Agency response deadline ⏰
2. Appeal deadline ⏰
3. Lawsuit deadline ⏰

COMMON RESPONSES & NEXT STEPS:
• Production Complete → Review & assess adequacy
• Partial Production → Request Vaughn index
• Objection → Analyze exemption, prepare appeal
• No Response → Follow-up → Escalate → Consider lawsuit

TACTICAL TIPS:
• Use certified mail for paper requests
• File via FOIAonline when available
• Request fee waivers for public interest
• Request expedited if circumstances warrant
`;
  }

  return `
⚖️ LITIGATION QUICK REFERENCE
═══════════════════════════════════════

RESPONSE TIMELINES:
• Answer Complaint: 21 days (federal)
• Motion Response: 14 days (federal)
• Discovery Response: 30 days
• Discovery Cutoff: 180 days

KEY DEADLINES TO TRACK:
1. Answer deadline ⏰
2. Motion response deadline ⏰
3. Discovery deadline ⏰
4. Statute of limitations ⏰

COMMON RESPONSES & NEXT STEPS:
• Motion Filed → Calendar response deadline
• Settlement Offer → Evaluate vs. litigation value
• Default → File for default judgment
• Discovery Received → Review → Object/follow up

TACTICAL TIPS:
• Document every deadline in calendar
• Use local rules for jurisdiction-specific timing
• Meet and confer before filing discovery motions
• Track all costs for potential fee recovery
`;
}

// ============================================================================
// Workflow List for Navigation
// ============================================================================

export function getWorkflowList(): { category: string; workflows: { id: string; name: string }[] }[] {
  return [
    {
      category: '📄 FOIA',
      workflows: getAllFoiaWorkflows().map((w) => ({ id: w.id, name: w.name })),
    },
    {
      category: '⚖️ Litigation',
      workflows: getAllLitigationWorkflows().map((w) => ({ id: w.id, name: w.name })),
    },
  ];
}
