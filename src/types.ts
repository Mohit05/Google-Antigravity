export interface AgentQuote {
  agent: string;
  dialogue: string;
}

export interface SynthesizedConcept {
  id: string;
  timestamp: string;
  prompt: string;
  concept: string;
  syntacticPlane: string;
  latentRepresentation: string;
  agenticCritique: AgentQuote[];
  fragmentedSynthesis: string;
}

export interface EnrollmentState {
  isEnrolled: boolean;
  name: string;
  background: string;
  primaryAgent: string;
  admissionScore: number;
  admittedAt: string;
}

export interface Lesson {
  id: string;
  phase: number;
  title: string;
  objective: string;
  queryToken: string;
  queryWeight: number;
  keyOffset: number;
  temperature: number;
  deconstruction: string;
}
