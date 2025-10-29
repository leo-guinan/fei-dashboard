'use client';

import { KPIMetric } from '@/types';

interface KPICardProps {
  metric: KPIMetric;
}

export default function KPICard({ metric }: KPICardProps) {
  const formatValue = (value: number, format: string) => {
    switch (format) {
      case 'percentage':
        return `${value.toFixed(1)}%`;
      case 'currency':
        return `$${value.toLocaleString()}`;
      case 'days':
        return `${value} days`;
      default:
        return value.toLocaleString();
    }
  };

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case 'positive':
        return 'text-emerald-400';
      case 'negative':
        return 'text-red-400';
      default:
        return 'text-slate-400';
    }
  };

  const getChangeIcon = (changeType: string) => {
    switch (changeType) {
      case 'positive':
        return '↗';
      case 'negative':
        return '↘';
      default:
        return '→';
    }
  };

  return (
    <div className="card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-slate-300">{metric.label}</h3>
        <span className={`text-xs ${getChangeColor(metric.changeType)}`}>
          {getChangeIcon(metric.changeType)} {Math.abs(metric.change).toFixed(1)}
        </span>
      </div>
      <div className="text-2xl font-bold text-white mb-1">
        {formatValue(metric.value, metric.format)}
      </div>
      <div className={`text-xs ${getChangeColor(metric.changeType)}`}>
        {metric.change > 0 ? '+' : ''}{metric.change.toFixed(1)} from last period
      </div>
    </div>
  );
}
