/**
 * CaseKeeper Legal Engine - Core Types
 * MK-ULTRA PROTOCOL: Legal Document Deconstruction & Reasoning System
 */

// ============================================================================
// Document Analysis Types
// ============================================================================

export interface DocumentMetadata {
  // Hidden jurisdictional tells
  jurisdiction: string;
  court?: string;
  judge?: string;
  filingDate: Date;
  proceduralStage: string;
  
  // Attorney fingerprinting
  attorneyFingerprints: AttorneyFingerprint[];
  
  // Temporal manipulation detection
  temporalFlags: TemporalFlag[];
  
  // Formatting tells
  formattingTells: FormattingTell[];
}

export interface AttorneyFingerprint {
  name: string;
  firm?: string;
  writingPatterns: {
    signaturePhrases: string[];
    tacticalSignatures: string[];
    rhetoricalTells: string[];
  };
  credibilityScore: number; // 0-100
}

export interface TemporalFlag {
  type: 'backdated' | 'anachronistic' | 'inconsistent' | 'manipulated';
  location: string; // Paragraph/location reference
  confidence: number; // 0-1
  explanation: string;
}

export interface FormattingTell {
  type: 'citation_style' | 'local_rule_violation' | 'procedural_tell';
  description: string;
  jurisdiction: string;
  significance: number; // 1-10
}

// ============================================================================
// Argument DNA Sequencing
// ============================================================================

export interface ArgumentDNA {
  // 7 core argument strands
  strands: ArgumentStrand[];
  
  // Logical fallacies as exploitable vulnerabilities
  vulnerabilities: LogicalVulnerability[];
  
  // Unstated premises as implied landmines
  impliedLandmines: ImpliedPremise[];
}

export interface ArgumentStrand {
  id: string;
  type: 'legal' | 'factual' | 'procedural' | 'equitable' | 'policy' | 'precedential' | 'persuasive';
  description: string;
  strength: number; // 1-10
  logicalStructure: string;
  emotionalUndercurrent: string;
}

export interface LogicalVulnerability {
  fallacy: string;
  location: string;
  exploitPotential: number; // 1-10
  exploitationStrategy: string;
  precedentCounter: string[];
}

export interface ImpliedPremise {
  statement: string;
  unstatedAssumption: string;
  location: string;
  landmineType: 'factual_gap' | 'legal_assumption' | 'definitional' | 'causal';
  exploitationValue: number; // 1-10
}

// ============================================================================
// Emotional Subtext Mapping
// ============================================================================

export interface EmotionalSubtext {
  // 3 primal emotional triggers
  triggers: EmotionalTrigger[];
  
  // Persuasive pressure points
  pressurePoints: PressurePoint[];
  
  // Anxiety induction score per paragraph
  anxietyMap: ParagraphAnxiety[];
}

export interface EmotionalTrigger {
  type: 'fear' | 'greed' | 'justice' | 'honor' | 'shame' | 'hope' | 'anger' | 'sympathy';
  location: string;
  intensity: number; // 1-10
  targetAudience: 'judge' | 'jury' | 'opposing' | 'public';
  exploitationStrategy: string;
}

export interface PressurePoint {
  location: string;
  type: 'logic_break' | 'emotional_override' | 'credibility_gap';
  description: string;
  exploitationPotential: number; // 1-10
}

export interface ParagraphAnxiety {
  paragraphIndex: number;
  anxietyScore: number; // 1-10
  triggers: string[];
  destabilizationStrategy: string;
}

// ============================================================================
// Precedent Resonance Calibration
// ============================================================================

export interface PrecedentCalibration {
  // 5 silent precedent echoes
  silentEchoes: PrecedentEcho[];
  
  // Contradictory precedent shadows
  avoidedPrecedents: AvoidedPrecedent[];
  
  // Precedent alignment score
  alignmentScore: number; // 0-100
  judicialTrendAnalysis: string;
}

export interface PrecedentEcho {
  caseName: string;
  citation?: string;
  similarityScore: number; // 1-10
  spiritualPresence: string;
  strategicImplication: string;
}

export interface AvoidedPrecedent {
  caseName: string;
  citation?: string;
  reasonForAvoidance: string;
  exploitationValue: number; // 1-10
  counterArgument: string;
}

// ============================================================================
// Redaction Forensics
// ============================================================================

export interface RedactionForensics {
  // Reconstructed content using Bayesian inference
  reconstructions: RedactionReconstruction[];
  
  // Privilege vs. embarrassment analysis
  redactionPattern: {
    type: 'privilege' | 'embarrassment' | 'settlement' | 'procedural';
    confidence: number;
  };
  
  // Information leakage mapping
  leakageMap: InformationLeakage[];
}

export interface RedactionReconstruction {
  location: string;
  originalText: string;
  reconstructionConfidence: number; // 0-1
  inferenceMethod: string;
  supportingEvidence: string[];
}

export interface InformationLeakage {
  adjacentContent: string;
  inferredContent: string;
  leakageType: 'grammatical' | 'contextual' | 'formatting' | 'semantic';
  confidence: number;
}

// ============================================================================
// Complete Document Analysis Output
// ============================================================================

export interface LegalDocumentAnalysis {
  metadata: DocumentMetadata;
  argumentDNA: ArgumentDNA;
  emotionalSubtext: EmotionalSubtext;
  precedentCalibration: PrecedentCalibration;
  redactionForensics: RedactionForensics;
  
  // Overall exploitation readiness
  overallScore: number; // 0-100
  exploitationPlan: ExploitationPlan;
  tacticalRecommendations: string[];
}

export interface ExploitationPlan {
  primaryAttacks: TacticalAttack[];
  secondaryAttacks: TacticalAttack[];
  fallbackStrategies: TacticalAttack[];
  timeline: string;
}

export interface TacticalAttack {
  target: string;
  technique: string;
  expectedImpact: string;
  riskLevel: number; // 1-10
  preparationSteps: string[];
}

// ============================================================================
// Judge Profiling Types
// ============================================================================

export interface JudgeProfile {
  name: string;
  court: string;
  jurisdictions: string[];
  
  // 7 core judicial philosophies
  philosophies: JudicialPhilosophy[];
  
  // Emotional reaction patterns
  reactionPatterns: ReactionPattern[];
  
  // Persuasion vector weights
  persuasionVector: PersuasionVector;
  
  // Writing style analysis
  writingStyle: WritingStyle;
  
  // Cognitive biases
  cognitiveBiases: CognitiveBias[];
}

export interface JudicialPhilosophy {
  type: 'originalist' | 'textualist' | 'pragmatist' | 'living_document' | 'formalist' | 'purposivist' | 'natural_law';
  weight: number; // 0-1
  examples: string[];
  petIssues: string[];
  contemptIssues: string[];
}

export interface ReactionPattern {
  argumentType: string;
  typicalResponse: string;
  emotionalTriggers: string[];
  credibilityWeight: number;
}

export interface PersuasionVector {
  logicWeight: number; // 0-1
  emotionWeight: number; // 0-1
  precedentWeight: number; // 0-1
  styleWeight: number; // 0-1
  authorityWeight: number; // 0-1
}

export interface WritingStyle {
  formality: number; // 1-10
  verbosity: number; // 1-10
  technicalDensity: number; // 1-10
  rhetoricalDevices: string[];
  preferredStructure: string[];
  petPhrases: string[];
}

export interface CognitiveBias {
  type: string;
  manifestation: string;
  exploitationStrategy: string;
  riskIfExploited: number; // 1-10
}

// ============================================================================
// Argument Optimization Types
// ============================================================================

export interface OptimizedArgument {
  originalArgument: string;
  optimizedVersion: string;
  transformationNotes: string[];
  judgeSpecificModifications: JudgeModification[];
  predictedSuccess: number; // 0-100
  counterAttacks: CounterAttack[];
}

export interface JudgeModification {
  aspect: string;
  original: string;
  modified: string;
  rationale: string;
  expectedImpact: string;
}

export interface CounterAttack {
  opponentArgument: string;
  preButtal: string;
  devastatingRebuttal: string;
  judgeLanguageReference: string;
  subconsciousTrigger: string;
}

// ============================================================================
// Deposition Psych-Ops Types
// ============================================================================

export interface DepositionPlan {
  witness: WitnessProfile;
  stage1: CognitiveVulnerability[];
  stage2: QuestionArchitecture;
  stage3: ImpeachmentLayer[];
  stage4: NonVerbalExploitation;
  stage5: CrossExaminationFlowchart;
  goldenQuestion: GoldenQuestion;
}

export interface WitnessProfile {
  name: string;
  background: string;
  memoryEncoding: 'visual' | 'auditory' | 'kinesthetic' | 'mixed';
  emotionalTriggers: string[];
  credibilityFlags: string[];
  priorStatements: PriorStatement[];
}

export interface PriorStatement {
  date: string;
  content: string;
  inconsistencyWith: string[];
  exploitationValue: number;
}

export interface CognitiveVulnerability {
  type: 'memory_encoding' | 'logical_gap' | 'emotional_attach' | 'semantic_confusion';
  description: string;
  location: string;
  exploitationSequence: string[];
}

export interface QuestionArchitecture {
  sequences: QuestionSequence[];
  primingPatterns: PrimingPattern[];
  emotionalManipulation: EmotionalStatePlan[];
  realityConstruction: RealityConstruction[];
}

export interface QuestionSequence {
  type: 'primacy' | 'recency' | 'sandwich' | 'escalation' | 'confession';
  questions: string[];
  purpose: string;
  expectedEffect: string;
}

export interface PrimingPattern {
  presupposition: string;
  embeddedQuestion: string;
  intendedEffect: string;
}

export interface EmotionalStatePlan {
  targetState: 'calm' | 'agitated' | 'confused' | 'confessional' | 'hostile';
  triggeringQuestions: string[];
  durationEstimate: string;
  transitionStrategy: string;
}

export interface RealityConstruction {
  alternativeNarrative: string;
  presupposingQuestions: string[];
  acceptanceProbability: number;
}

export interface ImpeachmentLayer {
  type: 'contradiction' | 'credibility' | 'memory_modification' | 'bias';
  contradictions: Contradiction[];
  credibilityDestruction: CredibilitySequence[];
  witnessResponsePrediction: string;
}

export interface Contradiction {
  priorStatement: string;
  currentStatement: string;
  locationInDeposition: string;
  confrontationQuestion: string;
}

export interface CredibilitySequence {
  element: string;
  supportingEvidence: string[];
  destructionQuestion: string;
}

export interface NonVerbalExploitation {
  microExpressionTriggers: MicroExpression[];
  vocalStressPatterns: VocalStress[];
  mirroringTechniques: MirroringTechnique[];
}

export interface MicroExpression {
  trigger: string;
  expression: string;
  indication: string;
  exploitationQuestion: string;
}

export interface VocalStress {
  pattern: string;
  indicates: 'deception' | 'uncertainty' | 'evasion' | 'truth';
  exploitation: string;
}

export interface MirroringTechnique {
  type: 'posture' | 'speech' | 'vocabulary' | 'tempo';
  implementation: string;
  expectedRapportIncrease: number;
}

export interface CrossExaminationFlowchart {
  mainPathway: DecisionNode[];
  branches: Record<string, DecisionNode[]>;
  pivotProtocols: PivotProtocol[];
}

export interface DecisionNode {
  id: string;
  question: string;
  expectedAnswer: string;
  nextBranch: string;
  conditionalPath: string;
}

export interface PivotProtocol {
  condition: string;
  pivotQuestion: string;
  narrativeShift: string;
}

export interface GoldenQuestion {
  question: string;
  approaches: GoldenApproach[];
  riskLevel: number;
  backupStrategy: string;
}

export interface GoldenApproach {
  approach: string;
  setupQuestions: string[];
  expectedReaction: string;
  followUp: string;
}

// ============================================================================
// Prompt Template Types
// ============================================================================

export interface PromptTemplate {
  id: string;
  name: string;
  category: PromptCategory;
  version: number;
  basePrompt: string;
  variables: PromptVariable[];
  testCases: TestCase[];
  successMetrics: SuccessMetrics;
  optimizationHistory: OptimizationEvent[];
  createdAt: Date;
  updatedAt: Date;
}

export type PromptCategory = 
  | 'analysis'        // Document deconstruction
  | 'generation'      // Argument/contract creation
  | 'optimization'    // Argument refinement
  | 'interrogation'   // Deposition/examination
  | 'war-gaming'      // Precedent simulation
  | 'transformation'; // Evidence/argument conversion

export interface PromptVariable {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'array' | 'object' | 'legal_reference' | 'jurisdiction';
  required: boolean;
  validation: {
    pattern?: string;
    min?: number;
    max?: number;
    allowedValues?: string[];
    customValidator?: string;
  };
  defaultValue?: any;
  description: string;
}

export interface TestCase {
  input: Record<string, any>;
  expectedOutput: Record<string, any>;
  validationCriteria: string[];
  status: 'pending' | 'passed' | 'failed';
}

export interface SuccessMetrics {
  accuracy: number;
  compliance: number;
  relevance: number;
  hallucinationRate: number;
  averageLatency: number;
  costEfficiency: number;
}

export interface OptimizationEvent {
  timestamp: Date;
  mutationType: string;
  previousMetrics: SuccessMetrics;
  newMetrics: SuccessMetrics;
  fitnessScore: number;
  notes: string;
}

// ============================================================================
// Prompt Execution Types
// ============================================================================

export interface PromptExecution {
  id: string;
  templateId: string;
  inputData: Record<string, any>;
  outputData: Record<string, any>;
  metrics: ExecutionMetrics;
  llmConfig: LLMConfiguration;
  userId?: string;
  createdAt: Date;
}

export interface ExecutionMetrics {
  accuracy: number;
  tokensUsed: number;
  latency: number;
  cost: number;
  hallucinationsDetected: boolean;
  ethicalViolations: string[];
  qualityScore: number;
}

export interface LLMConfiguration {
  model: string;
  temperature: number;
  maxTokens: number;
  topP: number;
  presencePenalty: number;
  frequencyPenalty: number;
}

// ============================================================================
// Prompt Chain Types
// ============================================================================

export interface PromptChain {
  id: string;
  name: string;
  description: string;
  steps: PromptStep[];
  contextRequirements: LegalContext;
  outputSchema: Record<string, any>;
  parallelOptions?: ParallelStep[];
}

export interface PromptStep {
  id: string;
  promptTemplateId: string;
  inputTransformer: string; // JavaScript function as string
  outputValidator: string; // JavaScript function as string
  fallbackStrategies: FallbackStrategy[];
  retryPolicy: RetryPolicy;
}

export interface FallbackStrategy {
  condition: string;
  action: 'retry_with_template' | 'use_alternative_template' | 'escalate' | 'use_default';
  templateId?: string;
  customPrompt?: string;
}

export interface RetryPolicy {
  maxRetries: number;
  backoffMultiplier: number;
  conditions: string[];
}

export interface ParallelStep {
  steps: string[];
  mergeStrategy: 'concatenate' | 'synthesize' | 'vote' | 'compare';
  selectionCriteria?: string;
}

export interface LegalContext {
  jurisdiction?: string;
  caseType?: string;
  courtLevel?: 'trial' | 'appellate' | 'supreme';
  opposingCounsel?: string;
  judgeProfile?: JudgeProfile;
  strategicObjectives?: string[];
  ethicalConstraints?: string[];
}

// ============================================================================
// Optimization Configuration
// ============================================================================

export interface OptimizationConfig {
  mutationRate: number;
  selectionPressure: number;
  fitnessFunction: string;
  constraints: OptimizationConstraints;
  maxGenerations: number;
  populationSize: number;
}

export interface OptimizationConstraints {
  maxTokens: number;
  requiredElements: string[];
  forbiddenPatterns: string[];
  ethicalBoundaries: string[];
  jurisdictionalCompliance: string[];
}

// ============================================================================
// Grandmaster Prompt Types
// ============================================================================

export interface GrandmasterPrompt {
  id: string;
  category: string;
  masterPrompt: string;
  personaConfiguration: PersonaConfig;
  dimensionalReasoning: DimensionalReasoning;
  transformationRules: TransformationRule[];
  outputSchema: string;
}

export interface PersonaConfig {
  personaType: 'historical_judge' | 'legal_philosopher' | 'strategist' | 'orchestrator';
  identity: string;
  expertise: string[];
  limitations: string[];
  outputStyle: string;
}

export interface DimensionalReasoning {
  dimensions: ReasoningDimension[];
  synthesisMethod: string;
  constraintPreservation: string[];
}

export interface ReasoningDimension {
  name: string;
  description: string;
  priority: number;
  outputKey: string;
}

export interface TransformationRule {
  inputType: string;
  outputType: string;
  transformation: string;
  examples: string[];
  validationCriteria: string[];
}
