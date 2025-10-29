'use client';

import { useState, useEffect } from 'react';
import { TabType, KPIMetric, FEIWeight } from '@/types';
import { mockData, getKPIs } from '@/lib/data';
import KPICard from '@/components/KPICard';
import ScatterChart from '@/components/charts/ScatterChart';
import FunnelChart from '@/components/charts/FunnelChart';
import HistogramChart from '@/components/charts/HistogramChart';
import LineChart from '@/components/charts/LineChart';
import WeightSlider from '@/components/WeightSlider';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('investor');
  const [kpis, setKpis] = useState<KPIMetric[]>([]);
  const [weights, setWeights] = useState<FEIWeight[]>(mockData.internal.weights);
  const [scenario, setScenario] = useState<'with' | 'without'>('with');

  useEffect(() => {
    setKpis(getKPIs(activeTab));
  }, [activeTab]);

  const handleWeightChange = (metric: string, newWeight: number) => {
    setWeights(prev => prev.map(w => 
      w.metric === metric ? { ...w, weight: newWeight } : w
    ));
  };

  const resetWeights = () => {
    setWeights(mockData.internal.weights);
  };

  const toggleScenario = () => {
    setScenario(prev => prev === 'with' ? 'without' : 'with');
  };

  // Mock FEI trend data
  const feiTrendData = [75, 77, 79, 81, 80, 82, 84, 83, 85, 87, 89, 88];
  const feiTrendLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-cyan-500/20 grid place-content-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">MetaSPN × ThinkFISH</h1>
              <p className="text-xs text-slate-400 -mt-0.5">Fundraising Effectiveness Index (FEI) — shared metric, three lenses</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="chip px-3 py-1 rounded-full bg-white/5">
              Cohort: <strong className="ml-1">Columbus Pod 01</strong>
            </span>
            <button 
              onClick={toggleScenario}
              className="px-3 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40"
            >
              Scenario: <span>{scenario === 'with' ? 'With ThinkFISH' : 'Without ThinkFISH'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {(['investor', 'internal', 'founder'] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`tab w-full px-4 py-3 rounded-xl border text-left capitalize ${
                activeTab === tab ? 'tab-active' : 'border-white/10 hover:border-white/20'
              }`}
            >
              {tab === 'internal' ? 'ThinkFISH Ops View' : `${tab} View`}
            </button>
          ))}
        </div>

        {/* KPI Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map((kpi) => (
            <KPICard key={kpi.id} metric={kpi} />
          ))}
        </section>

        {/* Tab Content */}
        {activeTab === 'investor' && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="card rounded-2xl p-5 lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Cohort Quality vs Velocity</h2>
                  <div className="text-xs text-slate-400">Higher-right = better</div>
                </div>
                <ScatterChart data={mockData.investor.companies} title="Quality vs Velocity" />
              </div>
              <div className="card rounded-2xl p-5">
                <h2 className="text-lg font-semibold mb-4">Top Signals (Investor‑friendly)</h2>
                <ul className="space-y-3 text-sm">
                  {mockData.investor.signals.map((signal, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span className="text-slate-300">{signal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="card rounded-2xl p-5">
                <h3 className="font-medium mb-3">Funnel Snapshot</h3>
                <FunnelChart data={mockData.investor.funnelStages} title="Funnel Snapshot" />
              </div>
              <div className="card rounded-2xl p-5">
                <h3 className="font-medium mb-3">Time to Term Sheet (days)</h3>
                <HistogramChart data={mockData.investor.companies} title="Time to Term Sheet" />
              </div>
              <div className="card rounded-2xl p-5">
                <h3 className="font-medium mb-3">Portfolio FEI Trend</h3>
                <LineChart data={feiTrendData} labels={feiTrendLabels} title="FEI Trend" />
              </div>
            </div>
          </section>
        )}

        {activeTab === 'internal' && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="card rounded-2xl p-5 lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Weighting Controls — FEI Composition</h2>
                  <button 
                    onClick={resetWeights}
                    className="text-xs px-3 py-1 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10"
                  >
                    Reset
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {weights.map((weight) => (
                    <WeightSlider
                      key={weight.metric}
                      weight={weight}
                      onWeightChange={handleWeightChange}
                    />
                  ))}
                </div>
              </div>
              <div className="card rounded-2xl p-5">
                <h2 className="text-lg font-semibold mb-4">Cohort Performance</h2>
                <div className="space-y-4">
                  {mockData.internal.cohortMetrics.map((metric) => (
                    <div key={metric.id} className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">{metric.label}</span>
                      <span className="text-lg font-semibold text-cyan-400">
                        {metric.value.toFixed(1)}
                        {metric.format === 'percentage' ? '%' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'founder' && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card rounded-2xl p-5">
                <h2 className="text-lg font-semibold mb-4">My Performance</h2>
                <div className="space-y-4">
                  {mockData.founder.personalMetrics.map((metric) => (
                    <div key={metric.id} className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">{metric.label}</span>
                      <span className="text-lg font-semibold text-cyan-400">
                        {metric.value.toFixed(1)}
                        {metric.format === 'percentage' ? '%' : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card rounded-2xl p-5">
                <h2 className="text-lg font-semibold mb-4">Benchmark Comparison</h2>
                <div className="text-sm text-slate-400">
                  <p>Your FEI score of 82 places you in the top 15% of your cohort.</p>
                  <p className="mt-2">Key areas for improvement:</p>
                  <ul className="mt-2 space-y-1">
                    <li>• Increase investor meeting frequency</li>
                    <li>• Strengthen product-market fit signals</li>
                    <li>• Optimize pitch deck for conversion</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
