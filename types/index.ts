export interface KPIMetric {
  id: string;
  label: string;
  value: number;
  change: number;
  changeType: 'positive' | 'negative' | 'neutral';
  format: 'number' | 'percentage' | 'currency' | 'days';
}

export interface Company {
  id: string;
  name: string;
  quality: number; // 0-100
  velocity: number; // 0-100
  fei: number; // 0-100
  stage: 'pre-seed' | 'seed' | 'series-a' | 'series-b' | 'series-c+';
  timeToTermSheet: number; // days
  status: 'active' | 'closed' | 'paused';
}

export interface FunnelStage {
  stage: string;
  count: number;
  conversionRate: number;
  avgTime: number; // days
}

export interface FEIWeight {
  metric: string;
  weight: number;
  description: string;
}

export interface TabData {
  investor: {
    companies: Company[];
    funnelStages: FunnelStage[];
    signals: string[];
  };
  internal: {
    weights: FEIWeight[];
    cohortMetrics: KPIMetric[];
  };
  founder: {
    personalMetrics: KPIMetric[];
    benchmarkData: any;
  };
}

export type TabType = 'investor' | 'internal' | 'founder';
