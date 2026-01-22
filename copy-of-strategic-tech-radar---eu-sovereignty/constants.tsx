
import { Quadrant, Ring, RadarItem } from './types';

export const INITIAL_RADAR_ITEMS: RadarItem[] = [
  {
    id: '1',
    name: 'Mistral Large 2',
    quadrant: Quadrant.AI_AGENTIC,
    ring: Ring.ADOPT,
    description: 'European frontier model with high efficiency and strong multilingual capabilities.',
    business_impact: 'Cost Efficiency | Flexibility',
    industry_relevance: ['Manufacturing', 'B2B Services'],
    sovereignty_note: 'EU-friendly',
    time_to_value_months: 2,
    last_updated: '2024-05-15',
    is_new: false
  },
  {
    id: '2',
    name: 'Autonomous Service Agents',
    quadrant: Quadrant.AI_AGENTIC,
    ring: Ring.TRIAL,
    description: 'Agentic workflows for automated aftermarket support and documentation lookup.',
    business_impact: 'Speed | Customer Satisfaction',
    industry_relevance: ['Machinery', 'Aftermarket'],
    sovereignty_note: 'EU-neutral',
    time_to_value_months: 6,
    last_updated: '2024-06-01',
    is_new: true
  },
  {
    id: '3',
    name: 'Composable Commerce (MACH)',
    quadrant: Quadrant.DIGITAL_PLATFORMS,
    ring: Ring.ADOPT,
    description: 'Microservices, API-first, Cloud-native, Headless architecture for flexible sales platforms.',
    business_impact: 'Umsatz | Scalability',
    industry_relevance: ['Manufacturing', 'B2B Services'],
    sovereignty_note: 'EU-neutral',
    time_to_value_months: 9,
    last_updated: '2023-12-10'
  },
  {
    id: '4',
    name: 'Digital Product Passport (DPP)',
    quadrant: Quadrant.REGULATION_SECURITY,
    ring: Ring.ASSESS,
    description: 'EU regulatory requirement for transparent product lifecycle data.',
    business_impact: 'Compliance | Risk',
    industry_relevance: ['Manufacturing', 'MedTech'],
    sovereignty_note: 'EU-friendly',
    time_to_value_months: 18,
    last_updated: '2024-05-20'
  },
  {
    id: '5',
    name: 'Event-Driven Data Mesh',
    quadrant: Quadrant.DATA_ARCHITECTURE,
    ring: Ring.TRIAL,
    description: 'Decentralized data ownership with real-time event streaming.',
    business_impact: 'Speed | Resilience',
    industry_relevance: ['Manufacturing', 'MedTech'],
    sovereignty_note: 'EU-neutral',
    time_to_value_months: 12,
    last_updated: '2024-04-12'
  },
  {
    id: '6',
    name: 'Gaia-X Integrated Cloud',
    quadrant: Quadrant.REGULATION_SECURITY,
    ring: Ring.HOLD,
    description: 'Federated data infrastructure for European digital sovereignty.',
    business_impact: 'Risk Management',
    industry_relevance: ['MedTech', 'Public Sector'],
    sovereignty_note: 'EU-friendly',
    time_to_value_months: 24,
    last_updated: '2024-02-28'
  },
  {
    id: '7',
    name: 'Hyperscaler AI (Closed)',
    quadrant: Quadrant.AI_AGENTIC,
    ring: Ring.ASSESS,
    description: 'Proprietary AI services from major US vendors.',
    business_impact: 'Speed | Capability',
    industry_relevance: ['All'],
    sovereignty_note: 'High Lock-in Risk',
    time_to_value_months: 3,
    last_updated: '2024-06-10'
  }
];

export const QUADRANT_COLORS = {
  [Quadrant.AI_AGENTIC]: '#3b82f6', // blue-500
  [Quadrant.DIGITAL_PLATFORMS]: '#10b981', // emerald-500
  [Quadrant.DATA_ARCHITECTURE]: '#f59e0b', // amber-500
  [Quadrant.REGULATION_SECURITY]: '#8b5cf6', // violet-500
};

export const RING_RADII = {
  [Ring.ADOPT]: 100,
  [Ring.TRIAL]: 180,
  [Ring.ASSESS]: 250,
  [Ring.HOLD]: 320
};
