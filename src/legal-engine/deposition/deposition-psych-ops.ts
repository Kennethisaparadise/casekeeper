/**
 * CaseKeeper Legal Engine - Deposition Psych-Ops Generator
 * CODE NAME: MEMORY RECONSTRUCTION
 */

import type {
  DepositionPlan,
  WitnessProfile,
  CognitiveVulnerability,
  QuestionArchitecture,
  QuestionSequence,
  PrimingPattern,
  EmotionalStatePlan,
  RealityConstruction,
  ImpeachmentLayer,
  Contradiction,
  CredibilitySequence,
  NonVerbalExploitation,
  MicroExpression,
  VocalStress,
  MirroringTechnique,
  CrossExaminationFlowchart,
  DecisionNode,
  PivotProtocol,
  GoldenQuestion,
  GoldenApproach,
} from '../types';

/**
 * DEPOSITION PSYCH-OPS GENERATOR
 * 
 * STAGE 1: Cognitive Vulnerability Mapping
 * STAGE 2: Question Architecture
 * STAGE 3: Impeachment Layering
 * STAGE 4: Non-Verbal Exploitation
 * STAGE 5: Cross-Examination Flowchart
 */
export class DepositionPsychOps {
  private witnessProfile: WitnessProfile;
  private caseContext: string;

  constructor(witnessName: string, background: string, caseIssue: string) {
    this.witnessProfile = {
      name: witnessName,
      background,
      memoryEncoding: this.detectMemoryEncoding(background),
      emotionalTriggers: this.extractEmotionalTriggers(background),
      credibilityFlags: this.identifyCredibilityFlags(background),
      priorStatements: [],
    };
    
    this.caseContext = caseIssue;
  }

  /**
   * STAGE 1: Cognitive Vulnerability Mapping
   */
  async mapCognitiveVulnerabilities(): Promise<CognitiveVulnerability[]> {
    const vulnerabilities: CognitiveVulnerability[] = [];

    // Memory encoding weakness
    vulnerabilities.push({
      type: 'memory_encoding',
      description: `Witness has ${this.witnessProfile.memoryEncoding} memory preference`,
      location: 'General cognitive profile',
      exploitationSequence: this.buildExploitationSequence('memory_encoding'),
    });

    // Logical consistency gaps
    if (this.witnessProfile.priorStatements.length > 1) {
      const gaps = this.findLogicalConsistencyGaps();
      for (const gap of gaps) {
        vulnerabilities.push({
          type: 'logical_gap',
          description: `Inconsistency between prior statements: ${gap}`,
          location: 'Prior statements',
          exploitationSequence: this.buildExploitationSequence('logical_gap'),
        });
      }
    }

    // Emotional attachment points
    for (const trigger of this.witnessProfile.emotionalTriggers) {
      vulnerabilities.push({
        type: 'emotional_attach',
        description: `Emotional attachment to: ${trigger}`,
        location: 'Background factors',
        exploitationSequence: this.buildExploitationSequence('emotional_attach'),
      });
    }

    return vulnerabilities;
  }

  private detectMemoryEncoding(background: string): 'visual' | 'auditory' | 'kinesthetic' | 'mixed' {
    const visualIndicators = ['see', 'look', 'picture', 'visual', 'eye', 'observe'];
    const auditoryIndicators = ['hear', 'listen', 'sound', 'voice', 'speak', 'talk'];
    const kinestheticIndicators = ['feel', 'touch', 'grasp', 'handle', 'experience'];

    let visualCount = 0, auditoryCount = 0, kinestheticCount = 0;

    for (const word of visualIndicators) {
      if (background.toLowerCase().includes(word)) visualCount++;
    }
    for (const word of auditoryIndicators) {
      if (background.toLowerCase().includes(word)) auditoryCount++;
    }
    for (const word of kinestheticIndicators) {
      if (background.toLowerCase().includes(word)) kinestheticCount++;
    }

    if (visualCount > auditoryCount && visualCount > kinestheticCount) return 'visual';
    if (auditoryCount > visualCount && auditoryCount > kinestheticCount) return 'auditory';
    if (kinestheticCount > visualCount && kinestheticCount > auditoryCount) return 'kinesthetic';
    
    return 'mixed';
  }

  private extractEmotionalTriggers(background: string): string[] {
    const triggers: string[] = [];
    
    if (/family|children|spouse|partner/i.test(background)) {
      triggers.push('Family relationships');
    }
    if (/career|reputation|professional/i.test(background)) {
      triggers.push('Professional reputation');
    }
    if (/financial|money|wealth|assets/i.test(background)) {
      triggers.push('Financial concerns');
    }
    if (/fear|concern|worry/i.test(background)) {
      triggers.push('Anxiety triggers');
    }

    return triggers;
  }

  private identifyCredibilityFlags(background: string): string[] {
    const flags: string[] = [];
    
    if (/terminated|fired|disciplined|investigated/i.test(background)) {
      flags.push('Employment issues');
    }
    if (/convicted|charged|arrested|felony|misdemeanor/i.test(background)) {
      flags.push('Criminal history');
    }
    if (/lied|deceived|misrepresented|dishonest/i.test(background)) {
      flags.push('Integrity concerns');
    }

    return flags;
  }

  private findLogicalConsistencyGaps(): string[] {
    // In a real implementation, this would compare prior statements
    // For now, return empty array
    return [];
  }

  private buildExploitationSequence(vulnerabilityType: string): string[] {
    const sequences: Record<string, string[]> = {
      'memory_encoding': [
        'Use mismatched sensory language to confuse witness',
        'Challenge witness with information in their non-preferred modality',
        'Create confusion through sensory overload',
      ],
      'logical_gap': [
        'Highlight inconsistency between prior statements',
        'Force witness to choose between conflicting versions',
        'Create doubt about witness reliability',
      ],
      'emotional_attach': [
        'Introduce topic related to emotional trigger',
        'Use emotional pressure to influence testimony',
        'Exploit emotional attachment to manipulate responses',
      ],
    };

    return sequences[vulnerabilityType] || [];
  }

  /**
   * STAGE 2: Question Architecture
   */
  buildQuestionArchitecture(): QuestionArchitecture {
    return {
      sequences: this.buildQuestionSequences(),
      primingPatterns: this.buildPrimingPatterns(),
      emotionalManipulation: this.buildEmotionalManipulationPlan(),
      realityConstruction: this.buildRealityConstruction(),
    };
  }

  private buildQuestionSequences(): QuestionSequence[] {
    const sequences: QuestionSequence[] = [];

    // Primacy/Recency exploitation
    sequences.push({
      type: 'primacy',
      questions: [
        'First, I want to establish the basic timeline of events...',
        'Can you walk me through what happened first?',
      ],
      purpose: 'Establish favorable narrative at beginning',
      expectedEffect: 'Witness will anchor on initial framing',
    });

    sequences.push({
      type: 'recency',
      questions: [
        'Finally, to conclude, what was the ultimate result?',
        'And how did that situation end?',
      ],
      purpose: 'Ensure favorable impression at end',
      expectedEffect: 'Witness will emphasize final impression',
    });

    sequences.push({
      type: 'sandwich',
      questions: [
        'Before we discuss the main issue, let me ask about background...',
        'Now, the central question: Did you...',
        'Finally, how did this affect the outcome?',
      ],
      purpose: 'Bury key question between neutral questions',
      expectedEffect: 'Witness less defensive about key question',
    });

    return sequences;
  }

  private buildPrimingPatterns(): PrimingPattern[] {
    const patterns: PrimingPattern[] = [];

    // Presupposition embedding
    patterns.push({
      presupposition: 'that you knew the policy',
      embeddedQuestion: 'When did you first learn that you knew the policy existed?',
      intendedEffect: 'Witness admits knowledge without realizing it',
    });

    patterns.push({
      presupposition: 'that the meeting occurred',
      embeddedQuestion: 'How long after the meeting did you realize the implications?',
      intendedEffect: 'Witness admits meeting occurred',
    });

    patterns.push({
      presupposition: 'that you were responsible',
      embeddedQuestion: 'What steps did you take to fulfill your responsibility?',
      intendedEffect: 'Witness admits responsibility',
    });

    return patterns;
  }

  private buildEmotionalManipulationPlan(): EmotionalStatePlan[] {
    const plans: EmotionalStatePlan[] = [];

    // Calm to agitated
    plans.push({
      targetState: 'agitated',
      triggeringQuestions: [
        'Isn\'t it true that you failed to follow basic procedures?',
        'How do you explain the numerous errors in your report?',
        'Don\'t you think you should have known better?',
      ],
      durationEstimate: '2-3 minutes',
      transitionStrategy: 'Rapid-fire questions without allowing recovery',
    });

    // Agitated to confused
    plans.push({
      targetState: 'confused',
      triggeringQuestions: [
        'Can you clarify exactly what you mean by that?',
        'I\'m not following your logic here...',
        'Could you repeat that more specifically?',
      ],
      durationEstimate: '1-2 minutes',
      transitionStrategy: 'Demand clarification while witness is agitated',
    });

    // Confused to confessional
    plans.push({
      targetState: 'confessional',
      triggeringQuestions: [
        'It sounds like you\'re having difficulty remembering...',
        'Perhaps you need to reconsider your earlier testimony?',
        'Would it be fair to say you\'re not entirely certain?',
      ],
      durationEstimate: '2-3 minutes',
      transitionStrategy: 'Sympathetic questioning after confusion',
    });

    return plans;
  }

  private buildRealityConstruction(): RealityConstruction[] {
    const constructions: RealityConstruction[] = [];

    // Alternative narrative through presupposition
    constructions.push({
      alternativeNarrative: 'Witness had clear knowledge of policy violations',
      presupposingQuestions: [
        'When you realized the policy was being violated...',
        'How did you attempt to address the violation?',
        'What was your responsibility in reporting it?',
      ],
      acceptanceProbability: 0.7,
    });

    return constructions;
  }

  /**
   * STAGE 3: Impeachment Layering
   */
  buildImpeachmentLayer(): ImpeachmentLayer {
    return {
      type: 'multi-layered',
      contradictions: this.generateContradictions(),
      credibilityDestruction: this.buildCredibilityDestruction(),
      witnessResponsePrediction: this.predictWitnessResponse(),
    };
  }

  private generateContradictions(): Contradiction[] {
    // In a real implementation, this would use prior statements
    // For now, create sample contradictions
    return [
      {
        priorStatement: 'I was not present during the incident',
        currentStatement: 'I observed what happened',
        locationInDeposition: 'Lines 150-155',
        confrontationQuestion: 'You previously stated you were not present, but now you say you observed. Which is accurate?',
      },
      {
        priorStatement: 'I didn\'t see anyone else there',
        currentStatement: 'Someone else confirmed my account',
        locationInDeposition: 'Lines 200-205',
        confrontationQuestion: 'How could someone confirm your account if you didn\'t see them there?',
      },
      {
        priorStatement: 'The document was created in January',
        currentStatement: 'The document was created in February',
        locationInDeposition: 'Lines 250-255',
        confrontationQuestion: 'Which month is correct, January or February?',
      },
    ];
  }

  private buildCredibilityDestruction(): CredibilitySequence[] {
    const sequences: CredibilitySequence[] = [];

    // Past dishonesty
    if (this.witnessProfile.credibilityFlags.includes('Integrity concerns')) {
      sequences.push({
        element: 'Credibility',
        supportingEvidence: ['Witness admitted to previous dishonesty'],
        destructionQuestion: 'You\'ve acknowledged lying before. Why should we believe you now?',
      });
    }

    // Inconsistent recollection
    sequences.push({
      element: 'Reliability',
      supportingEvidence: ['Multiple contradictory statements'],
      destructionQuestion: 'Given your inconsistent recollections, how can we rely on your testimony?',
    });

    // Motivation to lie
    sequences.push({
      element: 'Bias',
      supportingEvidence: ['Personal stake in outcome'],
      destructionQuestion: 'Don\'t you have a strong motivation to present a favorable version of events?',
    });

    return sequences;
  }

  private predictWitnessResponse(): string {
    // Based on background and emotional triggers
    if (this.witnessProfile.emotionalTriggers.includes('Professional reputation')) {
      return 'Witness likely to become defensive and protective of professional image';
    }
    
    if (this.witnessProfile.credibilityFlags.includes('Employment issues')) {
      return 'Witness may minimize employment problems and deflect blame';
    }

    return 'Standard witness behavior with moderate defensiveness';
  }

  /**
   * STAGE 4: Non-Verbal Exploitation
   */
  buildNonVerbalExploitation(): NonVerbalExploitation {
    return {
      microExpressionTriggers: this.identifyMicroExpressions(),
      vocalStressPatterns: this.mapVocalStress(),
      mirroringTechniques: this.prepareMirroringTechniques(),
    };
  }

  private identifyMicroExpressions(): MicroExpression[] {
    // These would be specific to individual witness in real implementation
    // For now, provide general examples
    return [
      {
        trigger: 'Direct contradiction question',
        expression: 'Brief facial twitch or eye movement',
        indication: 'Possible deception or discomfort',
        exploitationQuestion: 'You seem uncomfortable with that question. Is there something you\'re not telling us?',
      },
      {
        trigger: 'Question about timeline',
        expression: 'Touching face or throat',
        indication: 'Possible stress about accuracy',
        exploitationQuestion: 'Are you sure about those dates?',
      },
      {
        trigger: 'Question about responsibility',
        expression: 'Leaning back or turning away',
        indication: 'Avoidance of accountability',
        exploitationQuestion: 'Why are you trying to avoid taking responsibility?',
      },
    ];
  }

  private mapVocalStress(): VocalStress[] {
    return [
      {
        pattern: 'Increased pitch when discussing key events',
        indicates: 'deception',
        exploitation: 'Note the change in your voice when discussing this. Why is that?',
      },
      {
        pattern: 'Longer pauses before answering difficult questions',
        indicates: 'evasion',
        exploitation: 'You took a long time to answer that. What were you thinking about?',
      },
      {
        pattern: 'Increased speaking rate when under pressure',
        indicates: 'nervousness',
        exploitation: 'You\'re speaking very quickly. Are you nervous about something?',
      },
    ];
  }

  private prepareMirroringTechniques(): MirroringTechnique[] {
    return [
      {
        type: 'posture',
        implementation: 'Match witness posture subtly',
        expectedRapportIncrease: 0.6,
      },
      {
        type: 'speech',
        implementation: 'Match witness speaking pace and tone',
        expectedRapportIncrease: 0.5,
      },
      {
        type: 'vocabulary',
        implementation: 'Use similar language patterns as witness',
        expectedRapportIncrease: 0.4,
      },
    ];
  }

  /**
   * STAGE 5: Cross-Examination Flowchart
   */
  buildCrossExaminationFlowchart(): CrossExaminationFlowchart {
    return {
      mainPathway: this.buildMainDecisionTree(),
      branches: this.buildBranchingScenarios(),
      pivotProtocols: this.preparePivotProtocols(),
    };
  }

  private buildMainDecisionTree(): DecisionNode[] {
    return [
      {
        id: 'initial_approach',
        question: 'Begin with background establishment',
        expectedAnswer: 'Standard biographical information',
        nextBranch: 'establish_timeline',
        conditionalPath: 'If witness seems cooperative, continue directly',
      },
      {
        id: 'establish_timeline',
        question: 'Walk me through the timeline of events',
        expectedAnswer: 'Chronological sequence',
        nextBranch: 'challenge_key_points',
        conditionalPath: 'If witness is vague, press for specifics',
      },
      {
        id: 'challenge_key_points',
        question: 'Now I want to address some specific discrepancies',
        expectedAnswer: 'Defensive responses',
        nextBranch: 'contradict_statements',
        conditionalPath: 'If witness becomes evasive, intensify pressure',
      },
      {
        id: 'contradict_statements',
        question: 'This conflicts with what you said earlier',
        expectedAnswer: 'Attempts to reconcile differences',
        nextBranch: 'conclude',
        conditionalPath: 'If witness breaks, move to conclusion',
      },
      {
        id: 'conclude',
        question: 'So to summarize, you\'ve changed your story multiple times',
        expectedAnswer: 'Admission or further deflection',
        nextBranch: 'end',
        conditionalPath: 'End deposition based on response',
      },
    ];
  }

  private buildBranchingScenarios(): Record<string, DecisionNode[]> {
    return {
      'hostile_witness': [
        {
          id: 'hostile_approach',
          question: 'You seem reluctant to answer directly',
          expectedAnswer: 'Defensive response',
          nextBranch: 'intensify_pressure',
          conditionalPath: 'Apply more direct pressure',
        },
        {
          id: 'intensify_pressure',
          question: 'Are you refusing to answer under oath?',
          expectedAnswer: 'Either answer or assert privilege',
          nextBranch: 'record_non_cooperation',
          conditionalPath: 'Document non-cooperation',
        },
      ],
      'evasive_witness': [
        {
          id: 'identify_evasion',
          question: 'You seem to be avoiding the question',
          expectedAnswer: 'Claim of not understanding',
          nextBranch: 'simplify_question',
          conditionalPath: 'Rephrase question more directly',
        },
        {
          id: 'simplify_question',
          question: 'Let me ask this more directly: Did you or did you not?',
          expectedAnswer: 'Direct yes or no',
          nextBranch: 'probe_for_clarity',
          conditionalPath: 'If yes, probe deeper; if no, apply pressure',
        },
      ],
      'cooperative_witness': [
        {
          id: 'build_rapport',
          question: 'Thank you for your cooperation so far',
          expectedAnswer: 'Positive acknowledgment',
          nextBranch: 'probe_deeper',
          conditionalPath: 'Use cooperation to ask tougher questions',
        },
        {
          id: 'probe_deeper',
          question: 'Since you\'ve been so straightforward, let me ask about the harder issues',
          expectedAnswer: 'Continued honesty or deflection',
          nextBranch: 'apply_pressure_if_needed',
          conditionalPath: 'Maintain pressure if deflection begins',
        },
      ],
    };
  }

  private preparePivotProtocols(): PivotProtocol[] {
    return [
      {
        condition: 'Witness becomes hostile or uncooperative',
        pivotQuestion: 'I sense some tension here. Is there a reason you\'re reluctant to answer?',
        narrativeShift: 'Shift from information gathering to addressing witness attitude',
      },
      {
        condition: 'Witness begins making excuses',
        pivotQuestion: 'Are you trying to avoid responsibility?',
        narrativeShift: 'Shift from chronology to accountability',
      },
      {
        condition: 'Witness claims memory failure',
        pivotQuestion: 'Did you take notes or document this at the time?',
        narrativeShift: 'Shift from witness memory to documentary evidence',
      },
    ];
  }

  /**
   * Generate Golden Question
   */
  generateGoldenQuestion(): GoldenQuestion {
    return {
      question: this.constructGoldenQuestion(),
      approaches: this.developApproaches(),
      riskLevel: 0.7,
      backupStrategy: this.prepareBackupStrategy(),
    };
  }

  private constructGoldenQuestion(): string {
    // The golden question should address the core issue in the case
    return `Isn't it true that ${this.caseContext.replace(/\?/g, '')} and you knew it at the time?`;
  }

  private developApproaches(): GoldenApproach[] {
    return [
      {
        approach: 'Direct frontal assault',
        setupQuestions: [
          'Let\'s go back to the beginning',
          'You were present when this happened',
          'You understood the implications',
          'And you knew this was wrong',
        ],
        expectedReaction: 'Denial or admission',
        followUp: 'So you\'re saying you didn\'t know?',
      },
      {
        approach: 'Circumvention',
        setupQuestions: [
          'Other witnesses have testified differently',
          'The documents tell a different story',
          'Independent evidence shows something else',
        ],
        expectedReaction: 'Attempt to discredit other evidence',
        followUp: 'Then explain why all evidence contradicts your account',
      },
      {
        approach: 'Authority pressure',
        setupQuestions: [
          'Your supervisor told you about this policy',
          'Training materials covered this issue',
          'Company policy was clear on this point',
        ],
        expectedReaction: 'Blame others or policy confusion',
        followUp: 'So you\'re admitting you knew the policy but violated it anyway?',
      },
      {
        approach: 'Empathy trap',
        setupQuestions: [
          'I understand you were in a difficult position',
          'Everyone makes mistakes',
          'We all have pressures',
        ],
        expectedReaction: 'Lower guard and admit fault',
        followUp: 'So you acknowledge you made a mistake?',
      },
      {
        approach: 'Time pressure',
        setupQuestions: [
          'We\'re running out of time',
          'This is the last chance to be honest',
          'Your testimony ends here today',
        ],
        expectedReaction: 'Rushed admission or continued denial',
        followUp: 'So your final answer is the same as before?',
      },
    ];
  }

  private prepareBackupStrategy(): string {
    return 'If golden question fails, pivot to documentary evidence and independent witnesses';
  }

  /**
   * Generate Complete Deposition Plan
   */
  async generateCompletePlan(): Promise<DepositionPlan> {
    return {
      witness: this.witnessProfile,
      stage1: await this.mapCognitiveVulnerabilities(),
      stage2: this.buildQuestionArchitecture(),
      stage3: this.buildImpeachmentLayer(),
      stage4: this.buildNonVerbalExploitation(),
      stage5: this.buildCrossExaminationFlowchart(),
      goldenQuestion: this.generateGoldenQuestion(),
    };
  }
}

// =========================================================================
// Factory Functions
// =========================================================================

export function createDepositionPsychOps(
  witnessName: string,
  background: string,
  caseIssue: string
): DepositionPsychOps {
  return new DepositionPsychOps(witnessName, background, caseIssue);
}

export async function generateDepositionPlan(
  witnessName: string,
  background: string,
  caseIssue: string
): Promise<DepositionPlan> {
  const psychOps = new DepositionPsychOps(witnessName, background, caseIssue);
  return psychOps.generateCompletePlan();
}
