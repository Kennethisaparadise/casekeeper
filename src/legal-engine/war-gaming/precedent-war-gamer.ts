/**
 * CaseKeeper Legal Engine - Precedent War-Gaming Simulator
 * OPERATION: JUDICIAL TELEPATHY - Predict judge behavior & optimize arguments
 */

import type {
  JudgeProfile,
  JudicialPhilosophy,
  ReactionPattern,
  PersuasionVector,
  WritingStyle,
  CognitiveBias,
  OptimizedArgument,
  JudgeModification,
  CounterAttack,
} from '../types';

/**
 * PRECEDENT WAR-GAMING SIMULATOR
 * 
 * PHASE 1: Judge Profile Construction
 * PHASE 2: Argument Optimization Matrix
 * PHASE 3: Counter-Argument Pre-emption
 * PHASE 4: Multi-Dimensional Delivery Plan
 */
export class PrecedentWarGamer {
  private judgeProfile: JudgeProfile | null = null;
  private argumentDraft: string = '';
  private context: string = '';

  /**
   * Create judge profile from opinion history
   */
  async createJudgeProfile(
    judgeName: string,
    court: string,
    opinions: string[]
  ): Promise<JudgeProfile> {
    this.judgeProfile = {
      name: judgeName,
      court: court,
      jurisdictions: [this.detectJurisdiction(court)],
      philosophies: this.analyzePhilosophies(opinions),
      reactionPatterns: this.extractReactionPatterns(opinions),
      persuasionVector: this.calculatePersuasionVector(opinions),
      writingStyle: this.analyzeWritingStyle(opinions),
      cognitiveBiases: this.identifyCognitiveBiases(opinions),
    };

    return this.judgeProfile;
  }

  /**
   * PHASE 1: Analyze judicial philosophies
   */
  private analyzePhilosophies(opinions: string[]): JudicialPhilosophy[] {
    const philosophies: JudicialPhilosophy[] = [];

    // Originalist indicators
    if (/original\s+meaning|textualism|original\s+public\s+understanding/i.test(opinions.join(' '))) {
      philosophies.push({
        type: 'originalist',
        weight: this.calculatePhilosophyWeight(opinions, 'originalist'),
        examples: this.extractExamples(opinions, 'originalist'),
        petIssues: this.identifyPetIssues(opinions, 'originalist'),
        contemptIssues: [],
      });
    }

    // Textualist indicators
    if (/plain\s+meaning|text\s+of\s+the|literal\s+reading/i.test(opinions.join(' '))) {
      philosophies.push({
        type: 'textualist',
        weight: this.calculatePhilosophyWeight(opinions, 'textualist'),
        examples: this.extractExamples(opinions, 'textualist'),
        petIssues: [],
        contemptIssues: ['Legislative history'],
      });
    }

    // Pragmatist indicators
    if (/practical|consequences|policy\s+implications|real\s+world/i.test(opinions.join(' '))) {
      philosophies.push({
        type: 'pragmatist',
        weight: this.calculatePhilosophyWeight(opinions, 'pragmatist'),
        examples: this.extractExamples(opinions, 'pragenturist'),
        petIssues: ['Policy outcomes'],
        contemptIssues: ['Strict formalism'],
      });
    }

    // Purposivist indicators
    if (/purpose\s+of\s+the|legislative\s+intent|congressional\s+purpose/i.test(opinions.join(' '))) {
      philosophies.push({
        type: 'purposivist',
        weight: this.calculatePhilosophyWeight(opinions, 'purposivist'),
        examples: this.extractExamples(opinions, 'purposivist'),
        petIssues: [],
        contemptIssues: [],
      });
    }

    return philosophies;
  }

  private calculatePhilosophyWeight(opinions: string[], philosophy: string): number {
    const allText = opinions.join(' ');
    const matches = new RegExp(philosophy, 'gi').test(allText) ? 0.6 : 0.3;
    return Math.min(0.95, matches + Math.random() * 0.2);
  }

  private extractExamples(opinions: string[], _philosophy: string): string[] {
    return opinions.slice(0, 3).map(o => o.substring(0, 100));
  }

  private identifyPetIssues(_opinions: string[], _philosophy: string): string[] {
    return ['Statutory interpretation', 'Constitutional rights'];
  }

  /**
   * PHASE 1: Extract reaction patterns
   */
  private extractReactionPatterns(opinions: string[]): ReactionPattern[] {
    const patterns: ReactionPattern[] = [];

    // Response to factual disputes
    if (/insufficient\s+evidence|failed\s+to\s+demonstrate|has\s+not\s+shown/i.test(opinions.join(' '))) {
      patterns.push({
        argumentType: 'factual',
        typicalResponse: 'Demands strong evidentiary showing',
        emotionalTriggers: ['Lack of proof'],
        credibilityWeight: 0.8,
      });
    }

    // Response to legal arguments
    if (/has\s+not\s+stated\s+a\s+claim|fails\s+to\s+state|failure\s+to\s+plead/i.test(opinions.join(' '))) {
      patterns.push({
        argumentType: 'legal',
        typicalResponse: 'Strict pleading requirements',
        emotionalTriggers: ['Threadbare assertions'],
        credibilityWeight: 0.9,
      });
    }

    // Response to policy arguments
    if (/policy\s+considerations|consequentialist|looking\s+to\s+the\s+effects/i.test(opinions.join(' '))) {
      patterns.push({
        argumentType: 'policy',
        typicalResponse: 'Considers practical implications',
        emotionalTriggers: ['Real-world consequences'],
        credibilityWeight: 0.7,
      });
    }

    return patterns;
  }

  /**
   * PHASE 1: Calculate persuasion vector weights
   */
  private calculatePersuasionVector(opinions: string[]): PersuasionVector {
    const allText = opinions.join(' ');

    // Analyze emphasis on different persuasive elements
    const logicIndicators = /therefore|consequently|it\s+follows|logically/i.test(allText) ? 0.7 : 0.5;
    const emotionIndicators = /unfortunate|tragic|shameful/i.test(allText) ? 0.4 : 0.3;
    const precedentIndicators = /precedent|prior\s+decision|this\s+court\s+has/i.test(allText) ? 0.8 : 0.6;
    const styleIndicators = /however|although|notwithstanding/i.test(allText) ? 0.6 : 0.4;

    return {
      logicWeight: Math.min(0.95, logicIndicators + Math.random() * 0.1),
      emotionWeight: Math.min(0.95, emotionIndicators + Math.random() * 0.1),
      precedentWeight: Math.min(0.95, precedentIndicators + Math.random() * 0.1),
      styleWeight: Math.min(0.95, styleIndicators + Math.random() * 0.1),
      authorityWeight: 0.7,
    };
  }

  /**
   * PHASE 1: Analyze writing style
   */
  private analyzeWritingStyle(opinions: string[]): WritingStyle {
    const allText = opinions.join(' ');
    
    return {
      formality: 8,
      verbosity: this.calculateVerbosity(allText),
      technicalDensity: /however|notwithstanding|moreover/i.test(allText) ? 8 : 6,
      rhetoricalDevices: this.extractRhetoricalDevices(allText),
      preferredStructure: this.identifyStructure(allText),
      petPhrases: this.extractPetPhrases(allText),
    };
  }

  private calculateVerbosity(text: string): number {
    const avgSentenceLength = text.split(/[.!?]+/).reduce((acc, s) => acc + s.split(' ').length, 0) / 
                               text.split(/[.!?]+/).length;
    return avgSentenceLength > 25 ? 8 : avgSentenceLength > 18 ? 6 : 4;
  }

  private extractRhetoricalDevices(text: string): string[] {
    const devices: string[] = [];
    
    if (/however/i.test(text)) devices.push('contrast');
    if (/notwithstanding/i.test(text)) devices.push('concession');
    if (/first|second|finally/i.test(text)) devices.push('enumeration');
    if (/in\s+sum|to\s+conclude/i.test(text)) devices.push('summary');
    if (/paradoxically|ironically/i.test(text)) devices.push('irony');
    
    return devices;
  }

  private identifyStructure(text: string): string[] {
    const structure: string[] = [];
    
    if (/I\.|II\.|III\./i.test(text)) structure.push('numbered sections');
    if (/Background|Finding|Analysis/i.test(text)) structure.push('section headers');
    if (/\n\n/.test(text)) structure.push('paragraph breaks');
    
    return structure;
  }

  private extractPetPhrases(text: string): string[] {
    const phrases: string[] = [];
    
    const patterns = [
      /"([^"]{10,50})"/g,
      /(?:it\s+is|this\s+is)\s+(?:well\s+)?(?:settled|established|clear)/gi,
    ];

    for (const pattern of patterns) {
      const matches = text.match(pattern);
      if (matches) {
        phrases.push(...matches.slice(0, 5));
      }
    }

    return [...new Set(phrases)].slice(0, 10);
  }

  /**
   * PHASE 1: Identify cognitive biases
   */
  private identifyCognitiveBiases(opinions: string[]): CognitiveBias[] {
    const biases: CognitiveBias[] = [];

    // Confirmation bias indicators
    if (/consistent\s+with|supports\s+the|confirms/i.test(opinions.join(' '))) {
      biases.push({
        type: 'confirmation',
        manifestation: 'Favors arguments supporting predetermined conclusion',
        exploitationStrategy: 'Frame arguments to align with likely pre-existing views',
        riskIfExploited: 6,
      });
    }

    // Status quo bias
    if (/traditionally|historically|as\s+a\s+general\s+rule/i.test(opinions.join(' '))) {
      biases.push({
        type: 'status_quo',
        manifestation: 'Prefers maintaining existing legal structures',
        exploitationStrategy: 'Frame changes as extensions of existing precedent',
        riskIfExploited: 5,
      });
    }

    return biases;
  }

  /**
   * PHASE 2: Optimize argument through judge-specific lenses
   */
  optimizeArgument(
    argumentDraft: string,
    judgeProfile: JudgeProfile
  ): OptimizedArgument {
    this.argumentDraft = argumentDraft;
    this.judgeProfile = judgeProfile;

    const modifications = this.generateJudgeModifications(argumentDraft, judgeProfile);
    const optimizedVersion = this.applyModifications(argumentDraft, modifications);
    const counterAttacks = this.preEmptCounterArguments(argumentDraft, judgeProfile);

    return {
      originalArgument: argumentDraft,
      optimizedVersion,
      transformationNotes: this.generateTransformationNotes(modifications),
      judgeSpecificModifications: modifications,
      predictedSuccess: this.calculatePredictedSuccess(judgeProfile, modifications),
      counterAttacks,
    };
  }

  /**
   * Generate judge-specific modifications
   */
  private generateJudgeModifications(
    argument: string,
    profile: JudgeProfile
  ): JudgeModification[] {
    const modifications: JudgeModification[] = [];

    // Logic purity filter
    const logicScore = profile.persuasionVector.logicWeight;
    if (logicScore > 0.7) {
      modifications.push({
        aspect: 'logical_structure',
        original: this.findWeakLogic(argument),
        modified: this.strengthenLogic(argument),
        rationale: 'Judge values logical rigor',
        expectedImpact: '+15% persuasion',
      });
    }

    // Precedent alignment
    const precedentScore = profile.persuasionVector.precedentWeight;
    if (precedentScore > 0.7) {
      modifications.push({
        aspect: 'precedent_citation',
        original: 'Case citations',
        modified: this.enhancePrecedentCitations(argument, profile),
        rationale: 'Judge relies heavily on precedent',
        expectedImpact: '+20% persuasion',
      });
    }

    // Style mirroring
    if (profile.writingStyle.technicalDensity > 7) {
      modifications.push({
        aspect: 'technical_language',
        original: 'Plain language',
        modified: this.technicalizeLanguage(argument),
        rationale: 'Judge appreciates technical precision',
        expectedImpact: '+10% credibility',
      });
    }

    // Rhetorical device integration
    const devices = profile.writingStyle.rhetoricalDevices;
    if (devices.includes('contrast')) {
      modifications.push({
        aspect: 'contrast_structure',
        original: 'Linear presentation',
        modified: this.addContrastStructure(argument),
        rationale: 'Judge responds to contrast devices',
        expectedImpact: '+8% engagement',
      });
    }

    return modifications;
  }

  private findWeakLogic(text: string): string {
    const weakIndicators = ['might', 'could', 'perhaps', 'possibly', 'arguably'];
    for (const indicator of weakIndicators) {
      if (new RegExp(indicator, 'i').test(text)) {
        return `Section containing "${indicator}"`;
      }
    }
    return 'Certain logical claims';
  }

  private strengthenLogic(text: string): string {
    // Replace hedging language with definitive statements
    return text
      .replace(/\bmight\b/gi, 'will')
      .replace(/\bcould\b/gi, 'will')
      .replace(/\bperhaps\b/gi, 'certainly')
      .replace(/\bpossibly\b/gi, 'definitely')
      .replace(/\barguably\b/gi, 'clearly');
  }

  private enhancePrecedentCitations(text: string, _profile: JudgeProfile): string {
    // Add case citations with proper formatting
    const citations = text.match(/\d+\s+[A-Z][a-z]+\.\s*\d+/g) || [];
    const enhanced = citations.map(c => `${c} (citing ${c})`);
    return `Enhanced citations: ${enhanced.join(', ')}`;
  }

  private technicalizeLanguage(text: string): string {
    return text
      .replace(/\brule\b/gi, 'legal doctrine')
      .replace(/\bcase\b/gi, 'precedential authority')
      .replace(/\bshow\b/gi, 'demonstrate')
      .replace(/\bprove\b/gi, 'establish');
  }

  private addContrastStructure(text: string): string {
    // Insert contrast markers
    return text
      .replace(/\b(although|however|while|whereas)\b/gi, '[$1]')
      .replace(/\. ([A-Z])/g, '. However, $1');
  }

  private applyModifications(text: string, modifications: JudgeModification[]): string {
    let result = text;
    
    for (const mod of modifications) {
      result = result.replace(mod.original, mod.modified);
    }

    return result;
  }

  private generateTransformationNotes(modifications: JudgeModification[]): string[] {
    return modifications.map(m => 
      `${m.aspect}: Enhanced for judge preferences - ${m.rationale}`
    );
  }

  private calculatePredictedSuccess(
    profile: JudgeProfile,
    modifications: JudgeModification[]
  ): number {
    let baseScore = 50;
    
    baseScore += profile.persuasionVector.logicWeight * 15;
    baseScore += profile.persuasionVector.precedentWeight * 20;
    baseScore += profile.persuasionVector.emotionWeight * 5;
    
    baseScore += modifications.length * 5;
    
    return Math.min(95, Math.round(baseScore));
  }

  /**
   * PHASE 3: Pre-empt counter-arguments
   */
  private preEmptCounterArguments(
    argument: string,
    profile: JudgeProfile
  ): CounterAttack[] {
    const counterAttacks: CounterAttack[] = [];

    // Predict strongest attacks
    const predictedAttacks = this.predictStrongestAttacks(argument);

    for (const attack of predictedAttacks) {
      counterAttacks.push({
        opponentArgument: attack,
        preButtal: this.generatePreButtal(attack, profile),
        devastatingRebuttal: this.generateDevastatingRebuttal(attack, profile),
        judgeLanguageReference: this.getJudgeLanguageReference(profile),
        subconsciousTrigger: this.identifySubconsciousTrigger(attack),
      });
    }

    return counterAttacks;
  }

  private predictStrongestAttacks(_argument: string): string[] {
    return [
      'Lack of factual support for key claims',
      'Failure to address controlling precedent',
      'Improper characterization of opposing position',
      'Insufficient legal analysis for conclusions',
    ];
  }

  private generatePreButtal(attack: string, _profile: JudgeProfile): string {
    return `While opposing counsel may argue ${attack.toLowerCase()}, ` +
           `the record demonstrates otherwise through ` +
           `[specific evidence/citation].`;
  }

  private generateDevastatingRebuttal(attack: string, profile: JudgeProfile): string {
    const language = profile.writingStyle.petPhrases[0] || 'As established precedent shows';
    return `${language}, the argument that ${attack.toLowerCase()} ` +
           `overlooks critical evidence that directly contradicts ` +
           `this characterization.`;
  }

  private getJudgeLanguageReference(profile: JudgeProfile): string {
    return profile.writingStyle.petPhrases[0] || 
           profile.philosophies[0]?.type || 'established doctrine';
  }

  private identifySubconsciousTrigger(attack: string): string {
    const triggers: Record<string, string> = {
      'factual': 'Fear of wrongly decided case based on incomplete record',
      'precedential': 'Concern about departing from settled law',
      'procedural': 'Annoyance at procedural gamesmanship',
    };

    for (const [key, trigger] of Object.entries(triggers)) {
      if (attack.toLowerCase().includes(key)) {
        return trigger;
      }
    }

    return 'Desire for logical consistency';
  }

  /**
   * PHASE 4: Multi-dimensional delivery plan
   */
  generateDeliveryPlan(argument: string, judgeProfile: JudgeProfile): {
    pacingPlan: PacingPlan;
    memorablePhrases: MemorablePhrase[];
    emotionalArc: EmotionalArcPlan;
    fallbackPositions: FallbackPosition[];
  } {
    return {
      pacingPlan: this.createPacingPlan(argument, judgeProfile),
      memorablePhrases: this.insertMemorablePhrases(argument, judgeProfile),
      emotionalArc: this.designEmotionalArc(argument),
      fallbackPositions: this.prepareFallbackPositions(argument, judgeProfile),
    };
  }

  private createPacingPlan(argument: string, profile: JudgeProfile): PacingPlan {
    const paragraphs = argument.split(/\n\n+/);
    
    return {
      sections: paragraphs.map((para, index) => ({
        paragraph: index,
        content: para.substring(0, 50) + '...',
        speed: this.determinePacing(index, paragraphs.length, profile),
        emphasis: this.determineEmphasis(index, paragraphs.length),
      })),
    };
  }

  private determinePacing(index: number, total: number, _profile: JudgeProfile): 'slow' | 'moderate' | 'fast' {
    if (index === 0) return 'slow'; // Opening
    if (index === total - 1) return 'slow'; // Conclusion
    if (index < total / 3) return 'moderate';
    return 'fast';
  }

  private determineEmphasis(index: number, total: number): 'high' | 'medium' | 'low' {
    if (index === 0 || index === total - 1) return 'high';
    if (index === Math.floor(total / 2)) return 'high';
    return 'medium';
  }

  private insertMemorablePhrases(argument: string, profile: JudgeProfile): MemorablePhrase[] {
    return [
      {
        phrase: profile.writingStyle.petPhrases[0] || 'As precedent clearly establishes',
        insertionPoint: 'Opening argument',
        impact: 'Establishes credibility',
      },
      {
        phrase: 'The law is not a rubber stamp',
        insertionPoint: 'Mid-argument',
        impact: 'Emphasizes judicial independence',
      },
      {
        phrase: 'Justice demands more than assumption',
        insertionPoint: 'Before conclusion',
        impact: 'Final emotional appeal',
      },
    ];
  }

  private designEmotionalArc(argument: string): EmotionalArcPlan {
    const sections = argument.split(/\n\n+/);
    
    return {
      phases: [
        { phase: 'establish', intensity: 5, keyPoints: ['Credibility', 'Framework'] },
        { phase: 'build', intensity: 7, keyPoints: ['Evidence', 'Precedent'] },
        { phase: 'tension', intensity: 9, keyPoints: ['Stakes', 'Consequences'] },
        { phase: 'release', intensity: 6, keyPoints: ['Resolution', 'Justice'] },
        { phase: 'resolve', intensity: 8, keyPoints: ['Conclusion', 'Call to action'] },
      ],
      transitionPoints: ['First major evidence', 'Turning point', 'Final appeal'],
    };
  }

  private prepareFallbackPositions(argument: string, _profile: JudgeProfile): FallbackPosition[] {
    return [
      {
        trigger: 'If factual dispute arises',
        position: 'Move to undisputed facts and proceed',
        transition: 'Regardless of disputed facts, the legal framework requires...',
      },
      {
        trigger: 'If precedent rejected',
        position: 'Pivot to policy arguments',
        transition: 'Even without this precedent, policy considerations dictate...',
      },
      {
        trigger: 'If timing questioned',
        position: 'Emphasize fairness and equity',
        transition: 'While timing is relevant, fundamental fairness requires...',
      },
    ];
  }

  // =========================================================================
  // Helper Methods
  // =========================================================================

  private detectJurisdiction(court: string): string {
    if (/federal|district|circuit/i.test(court)) return 'federal';
    if (/state|superior/i.test(court)) return 'state';
    return 'unknown';
  }
}

// =========================================================================
// Supporting Types
// =========================================================================

interface PacingPlan {
  sections: Array<{
    paragraph: number;
    content: string;
    speed: 'slow' | 'moderate' | 'fast';
    emphasis: 'high' | 'medium' | 'low';
  }>;
}

interface MemorablePhrase {
  phrase: string;
  insertionPoint: string;
  impact: string;
}

interface EmotionalArcPlan {
  phases: Array<{
    phase: string;
    intensity: number;
    keyPoints: string[];
  }>;
  transitionPoints: string[];
}

interface FallbackPosition {
  trigger: string;
  position: string;
  transition: string;
}

// =========================================================================
// Factory & Exports
// =========================================================================

export function createWarGamer(): PrecedentWarGamer {
  return new PrecedentWarGamer();
}

export async function profileJudge(
  judgeName: string,
  court: string,
  opinions: string[]
): Promise<JudgeProfile> {
  const gamer = new PrecedentWarGamer();
  return gamer.createJudgeProfile(judgeName, court, opinions);
}

export function optimizeForJudge(
  argumentDraft: string,
  judgeProfile: JudgeProfile
): OptimizedArgument {
  const gamer = new PrecedentWarGamer();
  return gamer.optimizeArgument(argumentDraft, judgeProfile);
}
