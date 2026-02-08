/**
 * CaseKeeper Workflow Engine - Core Logic
 * Handles workflow execution, timeline calculations, and step progression
 */

import type {
  WorkflowTemplate,
  WorkflowStep,
  SuggestedAction,
  ActiveWorkflow,
  TimelineEntry,
  DeadlineCalculation,
  WorkflowContext,
} from './types';

/**
 * Calculate deadlines based on business/calendar days
 */
export function calculateDeadline(
  startDate: Date,
  days: number,
  options: {
    businessDays?: boolean;
    weekendsExcluded?: boolean;
    holidaysExcluded?: boolean;
    jurisdiction?: string;
  } = {}
): Date {
  const {
    businessDays = false,
    weekendsExcluded = false,
    holidaysExcluded = false,
    jurisdiction,
  } = options;

  const result = new Date(startDate);
  let daysRemaining = days;
  let direction = days >= 0 ? 1 : -1;

  // Absolute value for iteration
  const absDays = Math.abs(days);

  // Simple calendar day calculation
  // For full implementation, add holiday/jurisdiction logic
  if (!businessDays && !weekendsExcluded) {
    result.setDate(result.getDate() + days);
    return result;
  }

  // Business day calculation
  while (daysRemaining > 0) {
    result.setDate(result.getDate() + direction);
    const dayOfWeek = result.getDay();

    // Skip weekends
    if (weekendsExcluded && (dayOfWeek === 0 || dayOfWeek === 6)) {
      continue;
    }

    // Skip holidays (placeholder - would integrate holiday API)
    if (holidaysExcluded && isHoliday(result, jurisdiction)) {
      continue;
    }

    daysRemaining--;
  }

  return result;
}

/**
 * Check if date is a holiday (placeholder implementation)
 */
function isHoliday(date: Date, _jurisdiction?: string): boolean {
  // Would integrate with holiday API for actual implementation
  // Common US federal holidays:
  const holidays = [
    '01-01', // New Year's Day
    '07-04', // Independence Day
    '12-25', // Christmas
    '11-11', // Veterans Day
  ];

  const dateStr = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  return holidays.includes(dateStr);
}

/**
 * Get warning date (X days before deadline)
 */
export function getWarningDate(deadline: Date, warningDays: number): Date {
  const warning = new Date(deadline);
  warning.setDate(warning.getDate() - warningDays);
  return warning;
}

/**
 * Create timeline entry for a workflow step
 */
export function createTimelineEntry(
  step: WorkflowStep,
  documentId: string,
  caseId: string,
  previousDate: Date
): TimelineEntry {
  const expectedDate = calculateDeadline(previousDate, step.timingDays, {
    businessDays: step.timingType === 'business',
  });

  const deadlineDate = step.deadlineWarningDays
    ? calculateDeadline(expectedDate, 0) // Deadline is the expected date
    : undefined;

  return {
    stepId: step.id,
    documentId,
    caseId,
    expectedDate,
    deadlineDate,
    warningDate: step.deadlineWarningDays
      ? getWarningDate(expectedDate, step.deadlineWarningDays)
      : getWarningDate(expectedDate, 7), // Default 7-day warning
    status: 'pending',
  };
}

/**
 * Initialize a workflow from a template
 */
export function initializeWorkflow(
  template: WorkflowTemplate,
  caseId: string,
  documentId: string,
  startDate: Date = new Date()
): ActiveWorkflow {
  const initialEntry = createTimelineEntry(
    template.initialStep,
    documentId,
    caseId,
    startDate
  );

  return {
    id: crypto.randomUUID(),
    templateId: template.id,
    caseId,
    documentId,
    currentStepId: template.initialStep.id,
    status: 'active',
    startedAt: startDate,
    updatedAt: startDate,
    timeline: [initialEntry],
  };
}

/**
 * Advance workflow to next step
 */
export function advanceWorkflow(
  workflow: ActiveWorkflow,
  template: WorkflowTemplate,
  responseType?: string
): { workflow: ActiveWorkflow; actions: SuggestedAction[] } {
  const currentStep = findStepById(template, workflow.currentStepId);
  if (!currentStep) {
    throw new Error(`Step ${workflow.currentStepId} not found in template`);
  }

  let nextStepId = currentStep.id;
  let actions: SuggestedAction[] = currentStep.suggestedActions;

  // Handle response-based routing
  if (responseType && template.responseMap[responseType]) {
    const responseConfig = template.responseMap[responseType];
    if (responseConfig.nextSteps.length > 0) {
      nextStepId = responseConfig.nextSteps[0];
    }
    actions = responseConfig.newActions.length > 0
      ? responseConfig.newActions
      : currentStep.suggestedActions;
  } else {
    // Find next step in sequence
    const nextStep = findNextStep(template, currentStep.order);
    if (nextStep) {
      nextStepId = nextStep.id;
      actions = nextStep.suggestedActions;
    }
  }

  // Update timeline
  const lastEntry = workflow.timeline[workflow.timeline.length - 1];
  const newEntry = createTimelineEntry(
    findStepById(template, nextStepId)!,
    workflow.documentId,
    workflow.caseId,
    lastEntry.expectedDate
  );

  return {
    workflow: {
      ...workflow,
      currentStepId: nextStepId,
      updatedAt: new Date(),
      timeline: [...workflow.timeline, newEntry],
      status: nextStepId === currentStep.id ? 'completed' : 'active',
    },
    actions,
  };
}

/**
 * Check if workflow has overdue items
 */
export function checkOverdue(workflow: ActiveWorkflow): TimelineEntry[] {
  const now = new Date();
  return workflow.timeline.filter(
    (entry) =>
      entry.status === 'pending' &&
      entry.expectedDate < now
  );
}

/**
 * Get suggested actions for current state
 */
export function getSuggestedActions(
  workflow: ActiveWorkflow,
  template: WorkflowTemplate,
  context?: Partial<WorkflowContext>
): SuggestedAction[] {
  const currentStep = findStepById(template, workflow.currentStepId);
  if (!currentStep) return [];

  // Add step-specific actions
  let actions = [...currentStep.suggestedActions];

  // Add escalation path actions if applicable
  template.escalationPaths.forEach((path) => {
    if (shouldEscalate(workflow, path, context)) {
      actions = [...actions, ...path.tactics];
    }
  });

  return actions;
}

// ============================================================================
// Helper Functions
// ============================================================================

function findStepById(template: WorkflowTemplate, stepId: string): WorkflowStep | null {
  // Search in initialStep and through responseMap steps
  if (template.initialStep.id === stepId) {
    return template.initialStep;
  }

  // Search through responseMap for step references
  for (const responseKey of Object.keys(template.responseMap)) {
    const config = template.responseMap[responseKey];
    if (config.nextSteps.includes(stepId)) {
      // In real implementation, would need step storage
      // For now, return initialStep as placeholder
      return template.initialStep;
    }
  }

  return null;
}

function findNextStep(
  template: WorkflowTemplate,
  currentOrder: number
): WorkflowStep | null {
  // In real implementation, would have complete step chain
  // Placeholder: return null if no next step defined
  return null;
}

function shouldEscalate(
  workflow: ActiveWorkflow,
  path: { trigger: string },
  _context?: Partial<WorkflowContext>
): boolean {
  // Check timeline for escalation triggers
  const overdue = checkOverdue(workflow);

  switch (path.trigger) {
    case 'no_response_days':
      return overdue.length > 0;
    default:
      return false;
  }
}

/**
 * Format timeline for display
 */
export function formatTimeline(workflow: ActiveWorkflow): string {
  return workflow.timeline
    .map((entry, index) => {
      const status = entry.status === 'overdue' ? '⚠️ OVERDUE' : entry.status;
      const date = entry.expectedDate.toLocaleDateString();
      return `${index + 1}. Step ${entry.stepId}: ${date} [${status}]`;
    })
    .join('\n');
}
