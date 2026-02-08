/**
 * CaseKeeper Legal Engine - Prompt Template System
 * Database schemas and management for legal AI prompts
 */

import type {
  PromptTemplate,
  PromptCategory,
  PromptVariable,
  TestCase,
  SuccessMetrics,
  OptimizationEvent,
  PromptExecution,
  ExecutionMetrics,
  LLMConfiguration,
} from '../types';

/**
 * PROMPT TEMPLATE MANAGEMENT SYSTEM
 * 
 * CREATE TABLE prompt_templates (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   name VARCHAR(255) NOT NULL,
 *   category VARCHAR(100) NOT NULL,
 *   version FLOAT DEFAULT 1.0,
 *   base_prompt TEXT NOT NULL,
 *   variables JSONB NOT NULL DEFAULT '{}',
 *   test_cases JSONB NOT NULL DEFAULT '[]',
 *   success_metrics JSONB NOT NULL DEFAULT '{"accuracy": 0.95, "compliance": 1.0}',
 *   optimization_history JSONB NOT NULL DEFAULT '[]',
 *   created_at TIMESTAMP DEFAULT NOW(),
 *   updated_at TIMESTAMP DEFAULT NOW()
 * );
 * 
 * CREATE TABLE prompt_executions (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   template_id UUID REFERENCES prompt_templates(id),
 *   input_data JSONB NOT NULL,
 *   output_data JSONB NOT NULL,
 *   metrics JSONB NOT NULL,
 *   llm_config JSONB NOT NULL,
 *   user_id UUID REFERENCES auth.users(id),
 *   created_at TIMESTAMP DEFAULT NOW()
 * );
 */

export interface PromptTemplateRepository {
  create(template: Omit<PromptTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<PromptTemplate>;
  findById(id: string): Promise<PromptTemplate | null>;
  findByCategory(category: PromptCategory): Promise<PromptTemplate[]>;
  update(id: string, updates: Partial<PromptTemplate>): Promise<PromptTemplate | null>;
  delete(id: string): Promise<boolean>;
  search(query: string): Promise<PromptTemplate[]>;
}

export interface PromptExecutionRepository {
  create(execution: Omit<PromptExecution, 'id' | 'createdAt'>): Promise<PromptExecution>;
  findById(id: string): Promise<PromptExecution | null>;
  findByTemplateId(templateId: string, limit?: number): Promise<PromptExecution[]>;
  getMetricsForTemplate(templateId: string): Promise<ExecutionMetrics[]>;
}

/**
 * In-memory implementation for demonstration
 */
export class InMemoryPromptTemplateRepository implements PromptTemplateRepository {
  private templates: Map<string, PromptTemplate> = new Map();

  async create(templateData: Omit<PromptTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<PromptTemplate> {
    const id = crypto.randomUUID();
    const now = new Date();
    
    const template: PromptTemplate = {
      ...templateData,
      id,
      createdAt: now,
      updatedAt: now,
    };
    
    this.templates.set(id, template);
    return template;
  }

  async findById(id: string): Promise<PromptTemplate | null> {
    return this.templates.get(id) || null;
  }

  async findByCategory(category: PromptCategory): Promise<PromptTemplate[]> {
    return Array.from(this.templates.values())
      .filter(t => t.category === category);
  }

  async update(id: string, updates: Partial<PromptTemplate>): Promise<PromptTemplate | null> {
    const existing = this.templates.get(id);
    if (!existing) return null;

    const updated = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };

    this.templates.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.templates.delete(id);
  }

  async search(query: string): Promise<PromptTemplate[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.templates.values())
      .filter(t => 
        t.name.toLowerCase().includes(lowerQuery) ||
        t.basePrompt.toLowerCase().includes(lowerQuery) ||
        t.category.toLowerCase().includes(lowerQuery)
      );
  }
}

export class InMemoryPromptExecutionRepository implements PromptExecutionRepository {
  private executions: Map<string, PromptExecution> = new Map();

  async create(executionData: Omit<PromptExecution, 'id' | 'createdAt'>): Promise<PromptExecution> {
    const id = crypto.randomUUID();
    const execution: PromptExecution = {
      ...executionData,
      id,
      createdAt: new Date(),
    };
    
    this.executions.set(id, execution);
    return execution;
  }

  async findById(id: string): Promise<PromptExecution | null> {
    return this.executions.get(id) || null;
  }

  async findByTemplateId(templateId: string, limit?: number): Promise<PromptExecution[]> {
    const results = Array.from(this.executions.values())
      .filter(e => e.templateId === templateId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    return limit ? results.slice(0, limit) : results;
  }

  async getMetricsForTemplate(templateId: string): Promise<ExecutionMetrics[]> {
    return Array.from(this.executions.values())
      .filter(e => e.templateId === templateId)
      .map(e => e.metrics);
  }
}

/**
 * PROMPT TEMPLATE SERVICE
 * Handles business logic for prompt templates
 */
export class PromptTemplateService {
  private templateRepo: PromptTemplateRepository;
  private executionRepo: PromptExecutionRepository;

  constructor(
    templateRepo: PromptTemplateRepository,
    executionRepo: PromptExecutionRepository
  ) {
    this.templateRepo = templateRepo;
    this.executionRepo = executionRepo;
  }

  /**
   * Create a new prompt template with validation
   */
  async createTemplate(
    templateData: Omit<PromptTemplate, 'id' | 'createdAt' | 'updatedAt' | 'version'>
  ): Promise<PromptTemplate> {
    // Validate required fields
    if (!templateData.name.trim()) {
      throw new Error('Template name is required');
    }

    if (!templateData.basePrompt.trim()) {
      throw new Error('Base prompt is required');
    }

    // Validate variables
    for (const variable of templateData.variables) {
      if (variable.required && !variable.defaultValue) {
        console.warn(`Required variable ${variable.name} has no default value`);
      }
    }

    // Validate test cases
    for (const testCase of templateData.testCases) {
      if (typeof testCase.input !== 'object') {
        throw new Error(`Test case input must be an object, got ${typeof testCase.input}`);
      }
    }

    // Create with version 1.0
    return this.templateRepo.create({
      ...templateData,
      version: 1.0,
    });
  }

  /**
   * Update a template with version increment
   */
  async updateTemplate(
    id: string,
    updates: Partial<PromptTemplate>
  ): Promise<PromptTemplate | null> {
    const existing = await this.templateRepo.findById(id);
    if (!existing) {
      throw new Error(`Template with id ${id} not found`);
    }

    // Increment version if content is changing
    const newUpdates = { ...updates };
    if (newUpdates.basePrompt || newUpdates.variables) {
      newUpdates.version = existing.version + 0.1;
    }

    return this.templateRepo.update(id, newUpdates);
  }

  /**
   * Execute a prompt template with given input
   */
  async executeTemplate(
    templateId: string,
    inputData: Record<string, any>,
    llmConfig: LLMConfiguration
  ): Promise<{
    output: any;
    execution: PromptExecution;
  }> {
    const template = await this.templateRepo.findById(templateId);
    if (!template) {
      throw new Error(`Template with id ${templateId} not found`);
    }

    // Validate input against template variables
    const validationErrors = this.validateInput(inputData, template.variables);
    if (validationErrors.length > 0) {
      throw new Error(`Input validation failed: ${validationErrors.join(', ')}`);
    }

    // Process the prompt with variable substitution
    const processedPrompt = this.processVariables(template.basePrompt, inputData);

    // Simulate execution (in real implementation, this would call an LLM)
    const startTime = Date.now();
    const output = await this.simulateExecution(processedPrompt, llmConfig);
    const endTime = Date.now();

    // Calculate metrics
    const metrics: ExecutionMetrics = {
      accuracy: template.successMetrics.accuracy,
      tokensUsed: processedPrompt.length,
      latency: endTime - startTime,
      cost: 0.01, // Placeholder
      hallucinationsDetected: false,
      ethicalViolations: [],
      qualityScore: 0.95,
    };

    // Create execution record
    const execution = await this.executionRepo.create({
      templateId,
      inputData,
      outputData: output,
      metrics,
      llmConfig,
    });

    return { output, execution };
  }

  /**
   * Validate input against template variables
   */
  private validateInput(
    input: Record<string, any>,
    variables: PromptVariable[]
  ): string[] {
    const errors: string[] = [];

    for (const variable of variables) {
      const inputValue = input[variable.name];

      if (variable.required && inputValue === undefined) {
        errors.push(`Required variable '${variable.name}' is missing`);
        continue;
      }

      if (inputValue !== undefined) {
        // Type validation
        if (variable.type === 'string' && typeof inputValue !== 'string') {
          errors.push(`Variable '${variable.name}' must be a string`);
        } else if (variable.type === 'number' && typeof inputValue !== 'number') {
          errors.push(`Variable '${variable.name}' must be a number`);
        } else if (variable.type === 'boolean' && typeof inputValue !== 'boolean') {
          errors.push(`Variable '${variable.name}' must be a boolean`);
        }

        // Custom validation
        if (variable.validation.pattern && typeof inputValue === 'string') {
          const regex = new RegExp(variable.validation.pattern);
          if (!regex.test(inputValue)) {
            errors.push(`Variable '${variable.name}' does not match pattern: ${variable.validation.pattern}`);
          }
        }

        if (variable.validation.min !== undefined && typeof inputValue === 'number') {
          if (inputValue < variable.validation.min) {
            errors.push(`Variable '${variable.name}' must be at least ${variable.validation.min}`);
          }
        }

        if (variable.validation.max !== undefined && typeof inputValue === 'number') {
          if (inputValue > variable.validation.max) {
            errors.push(`Variable '${variable.name}' must be at most ${variable.validation.max}`);
          }
        }
      }
    }

    return errors;
  }

  /**
   * Process variables in prompt template
   */
  private processVariables(prompt: string, variables: Record<string, any>): string {
    let processed = prompt;

    for (const [name, value] of Object.entries(variables)) {
      // Replace {{name}} placeholders
      const regex = new RegExp(`{{\\s*${name}\\s*}}`, 'g');
      processed = processed.replace(regex, String(value));
      
      // Replace {name} placeholders (alternative syntax)
      const altRegex = new RegExp(`{\\s*${name}\\s*}`, 'g');
      processed = processed.replace(altRegex, String(value));
    }

    return processed;
  }

  /**
   * Simulate prompt execution (in real impl, this would call LLM)
   */
  private async simulateExecution(prompt: string, _config: LLMConfiguration): Promise<any> {
    // This is a simulation - in a real implementation, this would call an LLM API
    return {
      result: `Simulated execution of prompt: ${prompt.substring(0, 100)}...`,
      timestamp: new Date().toISOString(),
      simulated: true,
    };
  }

  /**
   * Get execution statistics for a template
   */
  async getTemplateStats(templateId: string): Promise<{
    totalExecutions: number;
    avgLatency: number;
    successRate: number;
    avgQualityScore: number;
  }> {
    const executions = await this.executionRepo.findByTemplateId(templateId);
    
    if (executions.length === 0) {
      return {
        totalExecutions: 0,
        avgLatency: 0,
        successRate: 0,
        avgQualityScore: 0,
      };
    }

    const totalLatency = executions.reduce((sum, exec) => sum + exec.metrics.latency, 0);
    const avgLatency = totalLatency / executions.length;
    
    const successfulExecutions = executions.filter(e => 
      e.metrics.qualityScore >= 0.8 // Assuming 0.8 is threshold for success
    ).length;
    const successRate = successfulExecutions / executions.length;
    
    const totalQuality = executions.reduce((sum, exec) => sum + exec.metrics.qualityScore, 0);
    const avgQualityScore = totalQuality / executions.length;

    return {
      totalExecutions: executions.length,
      avgLatency,
      successRate,
      avgQualityScore,
    };
  }
}

/**
 * GRANDMASTER PROMPT CATEGORIES
 */
export const GRANDMASTER_PROMPTS = {
  LEGAL_DECONSTRUCTION: {
    name: 'Legal Deconstruction Suite',
    category: 'analysis',
    templates: [
      {
        name: 'Precedent Dissection',
        basePrompt: `Dissect this precedent into: Holding, Dicta, Reasoning, Policy, Unstated Assumptions.`,
        variables: [
          { name: 'precedent_text', type: 'string', required: true, description: 'Full text of the precedent' }
        ]
      },
      {
        name: 'Statutory Interpretation Matrix',
        basePrompt: `Analyze this statute using: Literal, Purposive, Historical, Dynamic, Comparative readings.`,
        variables: [
          { name: 'statute_text', type: 'string', required: true, description: 'Full text of the statute' }
        ]
      },
      {
        name: 'Contract Clause Deconstructor',
        basePrompt: `Analyze for: Intent, Ambiguity, Custom vs. Trade Usage, Implied Terms.`,
        variables: [
          { name: 'clause_text', type: 'string', required: true, description: 'Text of the contract clause' }
        ]
      }
    ]
  },
  
  ARGUMENT_ARCHITECTURE: {
    name: 'Argument Architecture',
    category: 'generation',
    templates: [
      {
        name: 'IRAC Optimizer',
        basePrompt: `Transform facts into Issue-Rule-Analysis-Conclusion structure.`,
        variables: [
          { name: 'facts', type: 'string', required: true, description: 'Case facts' },
          { name: 'legal_issue', type: 'string', required: true, description: 'Primary legal issue' }
        ]
      },
      {
        name: 'Counter-Argument Anticipation',
        basePrompt: `Generate opponent's 5 strongest attacks and pre-buttals.`,
        variables: [
          { name: 'your_position', type: 'string', required: true, description: 'Your legal position' }
        ]
      },
      {
        name: 'Emotional Logic Weaving',
        basePrompt: `Merge rational argument with subconscious persuasion triggers.`,
        variables: [
          { name: 'rational_argument', type: 'string', required: true, description: 'Pure logical argument' }
        ]
      }
    ]
  },
  
  EVIDENCE_TRANSFORMATION: {
    name: 'Evidence Transformation',
    category: 'transformation',
    templates: [
      {
        name: 'Hearsay Exception Alchemist',
        basePrompt: `Convert inadmissible evidence into admissible forms.`,
        variables: [
          { name: 'inadmissible_evidence', type: 'string', required: true, description: 'Evidence currently inadmissible' }
        ]
      },
      {
        name: 'Character Evidence Gateway',
        basePrompt: `Find backdoor admissibility paths for propensity evidence.`,
        variables: [
          { name: 'character_evidence', type: 'string', required: true, description: 'Character evidence to admit' }
        ]
      },
      {
        name: 'Authentication Pathway Builder',
        basePrompt: `Create chains of custody and verification protocols.`,
        variables: [
          { name: 'evidence_item', type: 'string', required: true, description: 'Item needing authentication' }
        ]
      }
    ]
  },
  
  STRATEGIC_PSYCHO_LINGUISTICS: {
    name: 'Strategic Psycho-Linguistics',
    category: 'interrogation',
    templates: [
      {
        name: 'Judge-Specific Rhetorical Calibrator',
        basePrompt: `Match language to judicial cognitive style.`,
        variables: [
          { name: 'judge_profile', type: 'object', required: true, description: 'Judge\'s cognitive style profile' },
          { name: 'legal_argument', type: 'string', required: true, description: 'Argument to calibrate' }
        ]
      },
      {
        name: 'Jury Demographics Persuasion Mapper',
        basePrompt: `Adapt arguments to panel composition.`,
        variables: [
          { name: 'jury_demographics', type: 'object', required: true, description: 'Demographic information' },
          { name: 'legal_argument', type: 'string', required: true, description: 'Argument to adapt' }
        ]
      },
      {
        name: 'Witness Credibility Architect',
        basePrompt: `Build/destroy witness believability through language patterns.`,
        variables: [
          { name: 'witness_profile', type: 'object', required: true, description: 'Witness characteristics' },
          { name: 'credibility_goal', type: 'string', required: true, description: 'Build or destroy credibility' }
        ]
      }
    ]
  },
  
  PROCEDURAL_JIU_JITSU: {
    name: 'Procedural Jiu-Jitsu',
    category: 'optimization',
    templates: [
      {
        name: 'Motion Timing Optimizer',
        basePrompt: `Calculate perfect filing moments based on docket psychology.`,
        variables: [
          { name: 'motion_type', type: 'string', required: true, description: 'Type of motion' },
          { name: 'court_schedule', type: 'object', required: true, description: 'Court calendar' }
        ]
      },
      {
        name: 'Continuance Success Predictor',
        basePrompt: `Weave emergency narratives for deadline extensions.`,
        variables: [
          { name: 'circumstances', type: 'string', required: true, description: 'Reason for continuance' }
        ]
      },
      {
        name: 'Settlement Language Generator',
        basePrompt: `Craft "yes-able" proposals using prospect theory framing.`,
        variables: [
          { name: 'settlement_terms', type: 'object', required: true, description: 'Proposed terms' },
          { name: 'opposing_party_profile', type: 'object', required: true, description: 'Opposing party characteristics' }
        ]
      }
    ]
  }
};

/**
 * PROMPT MARKETPLACE SERVICE
 */
export class PromptMarketplaceService {
  private service: PromptTemplateService;

  constructor(service: PromptTemplateService) {
    this.service = service;
  }

  /**
   * Install grandmaster prompts
   */
  async installGrandmasterPrompts(): Promise<void> {
    for (const [categoryName, category] of Object.entries(GRANDMASTER_PROMPTS)) {
      for (const template of category.templates) {
        try {
          await this.service.createTemplate({
            name: template.name,
            category: category.category as PromptCategory,
            basePrompt: template.basePrompt,
            variables: template.variables,
            testCases: [],
            successMetrics: { accuracy: 0.95, compliance: 1.0 },
          });
        } catch (error) {
          console.warn(`Failed to install template ${template.name}:`, error);
        }
      }
    }
  }

  /**
   * Get recommended prompts for legal domain
   */
  getRecommendedPrompts(domain: string): string[] {
    const domainMap: Record<string, string[]> = {
      'contracts': ['Contract Clause Deconstructor', 'Counter-Argument Anticipation'],
      'litigation': ['IRAC Optimizer', 'Counter-Argument Anticipation', 'Witness Credibility Architect'],
      'real_estate': ['Contract Clause Deconstructor', 'Authentication Pathway Builder'],
      'employment': ['Hearsay Exception Alchemist', 'Character Evidence Gateway'],
      'criminal': ['Witness Credibility Architect', 'Evidence Transformation'],
    };

    return domainMap[domain] || [];
  }
}

// =========================================================================
// Factory Functions
// =========================================================================

export function createPromptTemplateService(
  templateRepo?: PromptTemplateRepository,
  executionRepo?: PromptExecutionRepository
): { service: PromptTemplateService; marketplace: PromptMarketplaceService } {
  const tplRepo = templateRepo || new InMemoryPromptTemplateRepository();
  const execRepo = executionRepo || new InMemoryPromptExecutionRepository();
  
  const service = new PromptTemplateService(tplRepo, execRepo);
  const marketplace = new PromptMarketplaceService(service);
  
  return { service, marketplace };
}
