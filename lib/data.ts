import { TabData, Company, FunnelStage, KPIMetric, FEIWeight } from '@/types';

// Mock data for the dashboard
export const mockDataWithThinkFISH: TabData = {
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

// Mock data WITHOUT ThinkFISH integration (shows worse performance)
export const mockDataWithoutThinkFISH: TabData = {
  investor: {
    companies: [
      { id: '1', name: 'TechFlow AI', quality: 75, velocity: 65, fei: 70, stage: 'seed', timeToTermSheet: 65, status: 'active' },
      { id: '2', name: 'DataVault', quality: 82, velocity: 55, fei: 69, stage: 'series-a', timeToTermSheet: 58, status: 'active' },
      { id: '3', name: 'CloudSync', quality: 66, velocity: 78, fei: 71, stage: 'pre-seed', timeToTermSheet: 72, status: 'active' },
      { id: '4', name: 'BlockChain Pro', quality: 78, velocity: 62, fei: 70, stage: 'seed', timeToTermSheet: 61, status: 'closed' },
      { id: '5', name: 'GreenTech Solutions', quality: 85, velocity: 72, fei: 79, stage: 'series-a', timeToTermSheet: 49, status: 'active' },
      { id: '6', name: 'HealthAI', quality: 69, velocity: 65, fei: 67, stage: 'pre-seed', timeToTermSheet: 68, status: 'paused' },
      { id: '7', name: 'FinTech Plus', quality: 81, velocity: 75, fei: 78, stage: 'series-b', timeToTermSheet: 55, status: 'active' },
      { id: '8', name: 'EduTech Platform', quality: 63, velocity: 58, fei: 60, stage: 'seed', timeToTermSheet: 75, status: 'active' },
    ],
    funnelStages: [
      { stage: 'Initial Contact', count: 150, conversionRate: 100, avgTime: 0 },
      { stage: 'First Meeting', count: 90, conversionRate: 60, avgTime: 5 },
      { stage: 'Due Diligence', count: 45, conversionRate: 50, avgTime: 21 },
      { stage: 'Term Sheet', count: 18, conversionRate: 40, avgTime: 42 },
      { stage: 'Closed', count: 12, conversionRate: 66.7, avgTime: 58 },
    ],
    signals: [
      'Limited product-market fit validation',
      'Founding team lacks domain expertise',
      'Unclear path to profitability',
      'Small addressable market (<$500M TAM)',
      'Weak competitive positioning',
      'Limited customer traction',
      'Poor unit economics',
      'Unclear go-to-market strategy',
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
      { id: 'avg-fei', label: 'Avg FEI Score', value: 70.5, change: -2.3, changeType: 'negative', format: 'number' },
      { id: 'conversion-rate', label: 'Conversion Rate', value: 8.0, change: -1.5, changeType: 'negative', format: 'percentage' },
      { id: 'avg-time', label: 'Avg Time to Close', value: 58, change: 8, changeType: 'negative', format: 'days' },
      { id: 'portfolio-size', label: 'Active Portfolio', value: 98, change: -15, changeType: 'negative', format: 'number' },
    ],
  },
  founder: {
    personalMetrics: [
      { id: 'my-fei', label: 'My FEI Score', value: 70, change: -5, changeType: 'negative', format: 'number' },
      { id: 'benchmark-rank', label: 'Cohort Ranking', value: 45, change: 8, changeType: 'negative', format: 'number' },
      { id: 'time-to-funding', label: 'Days to Funding', value: 65, change: 12, changeType: 'negative', format: 'days' },
      { id: 'investor-interest', label: 'Investor Meetings', value: 3, change: -2, changeType: 'negative', format: 'number' },
    ],
    benchmarkData: {
      // This would contain founder-specific benchmark data
    },
  },
};

export const getKPIs = (tab: keyof TabData, scenario: 'with' | 'without' = 'with'): KPIMetric[] => {
  const data = scenario === 'with' ? mockDataWithThinkFISH : mockDataWithoutThinkFISH;
  
  switch (tab) {
    case 'investor':
      return [
        { id: 'portfolio-fei', label: 'Portfolio FEI', value: data.investor.companies.reduce((sum, c) => sum + c.fei, 0) / data.investor.companies.length, change: scenario === 'with' ? 5.2 : -2.3, changeType: scenario === 'with' ? 'positive' : 'negative', format: 'number' },
        { id: 'conversion-rate', label: 'Conversion Rate', value: data.investor.funnelStages[data.investor.funnelStages.length - 1].conversionRate, change: scenario === 'with' ? 2.1 : -1.5, changeType: scenario === 'with' ? 'positive' : 'negative', format: 'percentage' },
        { id: 'avg-time', label: 'Avg Time to Close', value: data.investor.companies.reduce((sum, c) => sum + c.timeToTermSheet, 0) / data.investor.companies.length, change: scenario === 'with' ? -3 : 8, changeType: scenario === 'with' ? 'positive' : 'negative', format: 'days' },
        { id: 'active-deals', label: 'Active Deals', value: data.investor.companies.filter(c => c.status === 'active').length, change: scenario === 'with' ? 3 : -15, changeType: scenario === 'with' ? 'positive' : 'negative', format: 'number' },
      ];
    case 'internal':
      return data.internal.cohortMetrics;
    case 'founder':
      return data.founder.personalMetrics;
    default:
      return [];
  }
};

export const getData = (scenario: 'with' | 'without' = 'with'): TabData => {
  return scenario === 'with' ? mockDataWithThinkFISH : mockDataWithoutThinkFISH;
};
