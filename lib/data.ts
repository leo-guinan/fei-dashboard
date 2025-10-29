import { TabData, Company, FunnelStage, KPIMetric, FEIWeight } from '@/types';

// Mock data for the dashboard
export const mockData: TabData = {
  investor: {
    companies: [
      { id: '1', name: 'TechFlow AI', quality: 85, velocity: 78, fei: 82, stage: 'seed', timeToTermSheet: 45, status: 'active' },
      { id: '2', name: 'DataVault', quality: 92, velocity: 65, fei: 79, stage: 'series-a', timeToTermSheet: 38, status: 'active' },
      { id: '3', name: 'CloudSync', quality: 76, velocity: 88, fei: 81, stage: 'pre-seed', timeToTermSheet: 52, status: 'active' },
      { id: '4', name: 'BlockChain Pro', quality: 88, velocity: 72, fei: 80, stage: 'seed', timeToTermSheet: 41, status: 'closed' },
      { id: '5', name: 'GreenTech Solutions', quality: 95, velocity: 82, fei: 89, stage: 'series-a', timeToTermSheet: 29, status: 'active' },
      { id: '6', name: 'HealthAI', quality: 79, velocity: 75, fei: 77, stage: 'pre-seed', timeToTermSheet: 48, status: 'paused' },
      { id: '7', name: 'FinTech Plus', quality: 91, velocity: 85, fei: 88, stage: 'series-b', timeToTermSheet: 35, status: 'active' },
      { id: '8', name: 'EduTech Platform', quality: 73, velocity: 68, fei: 70, stage: 'seed', timeToTermSheet: 55, status: 'active' },
    ],
    funnelStages: [
      { stage: 'Initial Contact', count: 150, conversionRate: 100, avgTime: 0 },
      { stage: 'First Meeting', count: 120, conversionRate: 80, avgTime: 3 },
      { stage: 'Due Diligence', count: 85, conversionRate: 70.8, avgTime: 14 },
      { stage: 'Term Sheet', count: 45, conversionRate: 52.9, avgTime: 28 },
      { stage: 'Closed', count: 38, conversionRate: 84.4, avgTime: 42 },
    ],
    signals: [
      'Strong product-market fit indicators',
      'Experienced founding team with domain expertise',
      'Clear path to profitability within 18 months',
      'Large addressable market (>$1B TAM)',
      'Competitive moats and IP protection',
      'Customer traction and revenue growth',
      'Strong unit economics and LTV/CAC ratio',
      'Clear go-to-market strategy',
    ],
  },
  internal: {
    weights: [
      { metric: 'Product-Market Fit', weight: 25, description: 'Customer validation and market demand' },
      { metric: 'Team Quality', weight: 20, description: 'Founding team experience and capabilities' },
      { metric: 'Financial Health', weight: 20, description: 'Revenue, growth, and unit economics' },
      { metric: 'Market Opportunity', weight: 15, description: 'TAM, SAM, and competitive landscape' },
      { metric: 'Execution Velocity', weight: 10, description: 'Speed of product development and growth' },
      { metric: 'Risk Factors', weight: 10, description: 'Technical, market, and execution risks' },
    ],
    cohortMetrics: [
      { id: 'avg-fei', label: 'Avg FEI Score', value: 80.5, change: 5.2, changeType: 'positive', format: 'number' },
      { id: 'conversion-rate', label: 'Conversion Rate', value: 25.3, change: 2.1, changeType: 'positive', format: 'percentage' },
      { id: 'avg-time', label: 'Avg Time to Close', value: 42, change: -3, changeType: 'positive', format: 'days' },
      { id: 'portfolio-size', label: 'Active Portfolio', value: 156, change: 12, changeType: 'positive', format: 'number' },
    ],
  },
  founder: {
    personalMetrics: [
      { id: 'my-fei', label: 'My FEI Score', value: 82, change: 3, changeType: 'positive', format: 'number' },
      { id: 'benchmark-rank', label: 'Cohort Ranking', value: 15, change: -2, changeType: 'positive', format: 'number' },
      { id: 'time-to-funding', label: 'Days to Funding', value: 45, change: -5, changeType: 'positive', format: 'days' },
      { id: 'investor-interest', label: 'Investor Meetings', value: 8, change: 2, changeType: 'positive', format: 'number' },
    ],
    benchmarkData: {
      // This would contain founder-specific benchmark data
    },
  },
};

export const getKPIs = (tab: keyof TabData): KPIMetric[] => {
  switch (tab) {
    case 'investor':
      return [
        { id: 'portfolio-fei', label: 'Portfolio FEI', value: 80.5, change: 5.2, changeType: 'positive', format: 'number' },
        { id: 'conversion-rate', label: 'Conversion Rate', value: 25.3, change: 2.1, changeType: 'positive', format: 'percentage' },
        { id: 'avg-time', label: 'Avg Time to Close', value: 42, change: -3, changeType: 'positive', format: 'days' },
        { id: 'active-deals', label: 'Active Deals', value: 24, change: 3, changeType: 'positive', format: 'number' },
      ];
    case 'internal':
      return mockData.internal.cohortMetrics;
    case 'founder':
      return mockData.founder.personalMetrics;
    default:
      return [];
  }
};
