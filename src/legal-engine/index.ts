/**
 * CaseKeeper Legal Engine - Main Entry Point
 * The complete MK-ULTRA PROTOCOL legal AI system
 */

// Export all core types
export * from './types';

// Export document deconstructor (MK-ULTRA PROTOCOL)
export {
  LegalDocumentDeconstructor,
  createDocumentDeconstructor,
  analyzeLegalDocument,
} from './deconstructor/document-deconstructor';

// Export precedent war-gaming (JUDICIAL TELEPATHY)
export {
  PrecedentWarGamer,
  createWarGamer,
  profileJudge,
  optimizeForJudge,
} from './war-gaming/precedent-war-gamer';

// Export deposition psych-ops (MEMORY RECONSTRUCTION)
export {
  DepositionPsychOps,
  createDepositionPsychOps,
  generateDepositionPlan,
} from './deposition/deposition-psych-ops';

// Export prompt template system
export {
  InMemoryPromptTemplateRepository,
  InMemoryPromptExecutionRepository,
  PromptTemplateService,
  PromptMarketplaceService,
  GRANDMASTER_PROMPTS,
  createPromptTemplateService,
} from './database/prompt-template-system';

// Export legal reasoning orchestrator and optimizer
export {
  LegalReasoningOrchestrator,
  DarwinianPromptOptimizer,
  createLegalReasoningOrchestrator,
  createDarwinianOptimizer,
  createCompleteLegalEngine,
  type ChainExecutionResult,
  type PromptEvolutionConfig,
  type EvolutionResult,
} from './orchestrator/legal-reasoning-orchestrator';

// Export the ultimate Legal Reality Engine
export {
  LegalRealityEngine,
  createLegalRealityEngine,
  transmuteLegalReality,
  performUltimateLegalTransmutation,
} from './legal-reality-engine';

// Export Grandmaster Challenge Tests
export {
  GrandmasterChallenge,
  createGrandmasterChallenge,
} from './legal-reality-engine';

// Export all category-specific tools
export type {
  // Legal Deconstruction Tools
  LegalDocumentAnalysis,
  
  // Argument Architecture Tools
  OptimizedArgument,
  CounterAttack,
  
  // Evidence Transformation Tools
  DepositionPlan,
  
  // Strategic Psycho-Linguistics Tools
  JudgeProfile,
  
  // Procedural Jiu-Jitsu Tools
  PromptChain,
  PromptStep,
} from './types';

/**
 * Complete Legal AI System Factory
 */
export function createCompleteLegalAISystem() {
  const { service: templateService, marketplace } = createPromptTemplateService();
  const { orchestrator, optimizer } = createCompleteLegalEngine(templateService);
  
  return {
    // Core analysis engines
    documentDeconstructor: new LegalDocumentDeconstructor(''),
    precedentWarGamer: new PrecedentWarGamer(),
    depositionPsychOps: new DepositionPsychOps('', '', ''),
    
    // Prompt management system
    templateService,
    marketplace,
    
    // Advanced orchestration
    orchestrator,
    optimizer,
    
    // Ultimate reality engine
    realityEngine: new LegalRealityEngine(),
    
    // Grandmaster challenge tester
    grandmasterChallenge: new GrandmasterChallenge(),
  };
}

/**
 * Initialize the complete legal AI system with grandmaster prompts
 */
export async function initializeCompleteLegalSystem() {
  const system = createCompleteLegalAISystem();
  
  // Install all grandmaster prompts
  await system.marketplace.installGrandmasterPrompts();
  
  return system;
}

// Default export for easy initialization
export default initializeCompleteLegalSystem;
