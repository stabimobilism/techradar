
export enum Quadrant {
  AI_AGENTIC = 'AI & Agentic Systems',
  DIGITAL_PLATFORMS = 'Digital Platforms & Experience',
  DATA_ARCHITECTURE = 'Data, Integration & Architecture',
  REGULATION_SECURITY = 'Regulation, Security & Sovereignty'
}

export enum Ring {
  ADOPT = 'Adopt',
  TRIAL = 'Trial',
  ASSESS = 'Assess',
  HOLD = 'Hold'
}

export type SovereigntyStatus = 'EU-neutral' | 'EU-friendly' | 'US-centric' | 'High Lock-in Risk';

export interface RadarItem {
  id: string;
  name: string;
  quadrant: Quadrant;
  ring: Ring;
  description: string;
  business_impact: string;
  industry_relevance: string[];
  sovereignty_note: SovereigntyStatus;
  time_to_value_months: number;
  last_updated: string;
  is_new?: boolean;
}

export interface ChangelogEntry {
  date: string;
  item_name: string;
  change_type: 'Added' | 'Moved' | 'Risk Alert';
  description: string;
  trigger: string;
}

export interface Newsletter {
  id: string;
  date: string;
  title: string;
  summary: string;
  updates: ChangelogEntry[];
  strategic_reads: { title: string; url: string; source: string }[];
}
