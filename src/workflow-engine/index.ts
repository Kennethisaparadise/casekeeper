/**
 * CaseKeeper Workflow Engine - Main Export
 * Unified exports for workflow engine functionality
 */

// ============================================================================
// Core Types
// ============================================================================

export * from './types';

// ============================================================================
// Core Engine
// ============================================================================

export {
  calculateDeadline,
  getWarningDate,
  createTimelineEntry,
  initializeWorkflow,
  advanceWorkflow,
  checkOverdue,
  getSuggestedActions,
  formatTimeline,
} from './core/workflow-core';

// ============================================================================
// Response Handling
// ============================================================================

export {
  DEFAULT_RESPONSE_MAP,
  getResponseConfig,
  TACTICAL_SCENARIOS,
  getScenario,
  formatScenario,
} from './core/response-handler';

// ============================================================================
// Tactics Playbook
// ============================================================================

export {
  TACTICS_PLAYBOOK,
  getPlaybookScenario,
  getPlaybookActions,
  formatPlaybookScenario,
} from './core/tactics-playbook';

// ============================================================================
// Case-Type Specific Workflows
// ============================================================================

// FOIA
export {
  FOIA_REQUEST_WORKFLOW,
  FOIA_APPEAL_WORKFLOW,
  getFoiaWorkflow,
  getAllFoiaWorkflows,
  calculateFoiaDeadline,
  getFoiaAppealDeadline,
} from './case-types/foia/foia-workflows';

// Litigation
export {
  DEMAND_LETTER_WORKFLOW,
  COMPLAINT_WORKFLOW,
  MOTION_RESPONSE_WORKFLOW,
  DISCOVERY_REQUEST_WORKFLOW,
  getLitigationWorkflow,
  getAllLitigationWorkflows,
  calculateLitigationDeadline,
  getDiscoveryDeadline,
} from './case-types/litigation/litigation-workflows';

// Cross-Case
export {
  CROSS_CASE_TRIGGERS,
  ESCALATION_PATHS,
  shouldEscalate,
  getEscalationPath,
  getEscalationPathsForCategory,
  generateCrossCaseRecommendations,
  suggestCaseLink,
  formatCaseLinkSuggestion,
  getJurisdictionDeadline,
} from './case-types/shared/cross-case-logic';

// ============================================================================
// UI Components
// ============================================================================

export {
  WorkflowGuide,
  createWorkflowGuide,
  getQuickReference,
  getWorkflowList,
} from './ui/workflow-guide';

export {
  WorkflowPrompt,
  createPrompt,
  PROMPT_TEMPLATES,
  renderPromptCard,
  formatPromptForDisplay,
} from './ui/workflow-prompt';

// ============================================================================
// Convenience Functions
// ============================================================================

/**
 * Get workflow template by document type
 */
export function getWorkflowTemplate(documentType: string) {
  // Try FOIA workflows
  const foiaWorkflow = getFoiaWorkflow(documentType as any);
  if (foiaWorkflow) return foiaWorkflow;

  // Try litigation workflows
  const litigationWorkflow = getLitigationWorkflow(documentType);
  if (litigationWorkflow) return litigationWorkflow;

  return null;
}

/**
 * Generate complete workflow guide for a document
 */
export function generateWorkflowGuide(documentType: string, options?: {
  includeTactics?: boolean;
  includeTimeline?: boolean;
}) {
  const guide = createWorkflowGuide(documentType, options);
  return guide.render();
}

/**
 * Generate in-app prompt for common scenarios
 */
export function generatePrompt(
  scenario: 'foia_request' | 'foia_no_response' | 'foia_objection' | 'motion_received' | 'settlement_offer',
  data?: Record<string, any>
) {
  const templates = PROMPT_TEMPLATES;

  switch (scenario) {
    case 'foia_request':
      return templates.foiaRequestCreated(data?.requestType || 'federal');
    case 'foia_no_response':
      return templates.foiaNoResponse(data?.daysElapsed || 0);
    case 'foia_objection':
      return templates.foiaObjection(data?.exemption || 'unknown');
    case 'motion_received':
      return templates.litigationMotionReceived(
        data?.motionType || 'motion',
        data?.deadline || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
      );
    case 'settlement_offer':
      return templates.settlementOffer(data?.amount || 'unknown');
    default:
      return null;
  }
}

/**
 * Quick reference for case type
 */
export function quickReference(caseType: 'foia' | 'litigation') {
  return getQuickReference(caseType);
}

/**
 * List all available workflows
 */
export function listWorkflows() {
  return getWorkflowList();
}
