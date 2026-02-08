# CaseKeeper Workflow Engine

Smart document lifecycle management with tactical guidance and timeline predictions.

## Overview

The Workflow Engine provides:
- **Document workflows** with defined lifecycles and response mapping
- **Tactical playbooks** with step-by-step guidance for common scenarios
- **Timing calculations** with business/calendar day support
- **Cross-case escalation** paths (FOIA → Litigation)
- **UI components** for workflow guides and in-app prompts

## Quick Start

```typescript
import { 
  getWorkflowTemplate,
  generatePrompt,
  quickReference 
} from './workflow-engine';

// Get workflow for a document type
const workflow = getWorkflowTemplate('foia_request_federal');

// Generate an in-app prompt
const prompt = generatePrompt('foia_no_response', { daysElapsed: 25 });

// Get quick reference for case type
const ref = quickReference('foia');
```

## Architecture

```
workflow-engine/
├── types.ts                    # Core type definitions
├── index.ts                    # Main exports
├── core/
│   ├── workflow-core.ts        # Core workflow logic
│   ├── response-handler.ts     # Response → action mapping
│   └── tactics-playbook.ts     # Strategic guidance
├── case-types/
│   ├── foia/                   # FOIA-specific workflows
│   ├── litigation/             # Litigation-specific workflows
│   └── shared/                 # Cross-case escalation logic
└── ui/
    ├── workflow-guide.tsx      # Reference view component
    └── workflow-prompt.tsx     # In-app prompt component
```

## Document Types Supported

### FOIA
- `foia_request_federal`
- `foia_request_state`
- `foia_request_local`
- `foia_appeal`

### Litigation
- `demand_letter`
- `complaint_civil`
- `motion_dismiss`
- `motion_summary_judgment`
- `discovery_request`
- `response_brief`

## Response Handling

Each workflow maps responses to next actions:

```typescript
responseMap: {
  no_response: {
    nextSteps: ['follow_up_1', 'escalate_liaison'],
    newActions: [
      {
        id: 'send_follow_up',
        text: 'Send formal follow-up letter',
        type: 'document',
        priority: 'immediate',
      },
    ],
  },
}
```

## Tactical Scenarios

Built-in scenarios for common situations:
- FOIA request filed
- Agency silent / no response
- Privilege/exemption objection
- Partial document production
- Litigation escalation
- Settlement discussions

## Timeline Engine

```typescript
// Calculate deadline
const deadline = calculateDeadline(startDate, 20, {
  businessDays: true,
  weekendsExcluded: true,
});

// Initialize workflow
const workflow = initializeWorkflow(template, caseId, documentId);
```

## Cross-Case Escalation

Handles FOIA → Litigation transitions:

```typescript
const suggestion = suggestCaseLink('foia_request', 'no_response');
// → { suggestedLinkType: 'predecessor', targetCaseType: 'litigation' }
```

## UI Components

### Workflow Guide
```typescript
const guide = createWorkflowGuide('foia_request_federal', {
  includeTactics: true,
  includeTimeline: true,
});
console.log(guide.render());
```

### In-App Prompts
```typescript
const prompt = PROMPT_TEMPLATES.foiaNoResponse(25);
console.log(renderPromptCard(prompt));
```

## Usage Examples

### When creating a FOIA request:
```typescript
const prompt = generatePrompt('foia_request', { requestType: 'federal' });
// → Shows: confirm receipt, calendar deadlines, appeal deadline
```

### When agency doesn't respond:
```typescript
const prompt = generatePrompt('foia_no_response', { daysElapsed: 25 });
// → Shows: follow-up letter, call agency, escalate to liaison
```

### When motion received in litigation:
```typescript
const prompt = generatePrompt('motion_received', { 
  motionType: 'motion_to_dismiss',
  deadline: new Date('2025-02-15')
});
// → Shows: calendar deadline, analyze, research, draft response
```

## Integration

Import and use with your existing case store:

```typescript
import { 
  getWorkflowTemplate,
  initializeWorkflow,
  advanceWorkflow,
  checkOverdue,
} from './workflow-engine';

// When document created
const workflow = initializeWorkflow(
  getWorkflowTemplate(documentType)!,
  caseId,
  documentId
);

// When response logged
const result = advanceWorkflow(
  workflow,
  template,
  responseType
);

// Check for overdue items
const overdue = checkOverdue(workflow);
```
