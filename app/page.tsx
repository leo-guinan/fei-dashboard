'use client';

import { useState, useEffect } from 'react';
import { TabType, KPIMetric, FEIWeight } from '@/types';
import { getKPIs, getData } from '@/lib/data';
import KPICard from '@/components/KPICard';
import ScatterChart from '@/components/charts/ScatterChart';
import FunnelChart from '@/components/charts/FunnelChart';
import HistogramChart from '@/components/charts/HistogramChart';
import LineChart from '@/components/charts/LineChart';
import WeightSlider from '@/components/WeightSlider';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('investor');
  const [kpis, setKpis] = useState<KPIMetric[]>([]);
  const [weights, setWeights] = useState<FEIWeight[]>(getData('with').internal.weights);
  const [scenario, setScenario] = useState<'with' | 'without'>('with');

  useEffect(() => {
    setKpis(getKPIs(activeTab, scenario));
  }, [activeTab, scenario]);

  const handleWeightChange = (metric: string, newWeight: number) => {
    setWeights(prev => prev.map(w => 
      w.metric === metric ? { ...w, weight: newWeight } : w
    ));
  };

  const resetWeights = () => {
    setWeights(getData(scenario).internal.weights);
  };

  const toggleScenario = () => {
    setScenario(prev => prev === 'with' ? 'without' : 'with');
  };

  // Get current data based on scenario
  const currentData = getData(scenario);
  
  // Mock FEI trend data (worse without ThinkFISH)
  const feiTrendData = scenario === 'with' 
    ? [75, 77, 79, 81, 80, 82, 84, 83, 85, 87, 89, 88]
    : [65, 63, 61, 59, 62, 60, 58, 61, 59, 57, 55, 58];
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
              className={`px-3 py-1 rounded-full border transition-all ${
                scenario === 'with' 
                  ? 'bg-cyan-500/20 hover:bg-cyan-500/30 border-cyan-500/40' 
                  : 'bg-red-500/20 hover:bg-red-500/30 border-red-500/40'
              }`}
            >
              Scenario: <span className={scenario === 'with' ? 'text-cyan-400' : 'text-red-400'}>
                {scenario === 'with' ? 'With ThinkFISH' : 'Without ThinkFISH'}
              </span>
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

        {/* Scenario Impact Summary */}
        {scenario === 'without' && (
          <section className="mb-8">
            <div className="card rounded-2xl p-6 border-red-500/20 bg-red-500/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-8 w-8 rounded-lg bg-red-500/20 grid place-content-center">
                  <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-red-400">ThinkFISH Impact Analysis</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-slate-300 mb-2">Portfolio Performance</p>
                  <p className="text-red-400">-10 FEI points • -17% conversion • +16 days to close</p>
                </div>
                <div>
                  <p className="text-slate-300 mb-2">Founder Experience</p>
                  <p className="text-red-400">-12 FEI points • -30 ranking positions • +20 days to funding</p>
                </div>
                <div>
                  <p className="text-slate-300 mb-2">Investor Signals</p>
                  <p className="text-red-400">Weak validation • Poor positioning • Limited traction</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Tab Content */}
        {activeTab === 'investor' && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="card rounded-2xl p-5 lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Cohort Quality vs Velocity</h2>
                  <div className="text-xs text-slate-400">Higher-right = better</div>
                </div>
                <ScatterChart data={currentData.investor.companies} title="Quality vs Velocity" />
              </div>
              <div className="card rounded-2xl p-5">
                <h2 className="text-lg font-semibold mb-4">Top Signals (Investor‑friendly)</h2>
                <ul className="space-y-3 text-sm">
                  {currentData.investor.signals.map((signal, index) => (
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
                <FunnelChart data={currentData.investor.funnelStages} title="Funnel Snapshot" />
              </div>
              <div className="card rounded-2xl p-5">
                <h3 className="font-medium mb-3">Time to Term Sheet (days)</h3>
                <HistogramChart data={currentData.investor.companies} title="Time to Term Sheet" />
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
                  {currentData.internal.cohortMetrics.map((metric) => (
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
                  {currentData.founder.personalMetrics.map((metric) => (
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
                  {scenario === 'with' ? (
                    <>
                      <p>Your FEI score of 82 places you in the top 15% of your cohort.</p>
                      <p className="mt-2">Key areas for improvement:</p>
                      <ul className="mt-2 space-y-1">
                        <li>• Increase investor meeting frequency</li>
                        <li>• Strengthen product-market fit signals</li>
                        <li>• Optimize pitch deck for conversion</li>
                      </ul>
                    </>
                  ) : (
                    <>
                      <p className="text-red-400">Your FEI score of 70 places you in the bottom 45% of your cohort.</p>
                      <p className="mt-2 text-red-300">Critical issues without ThinkFISH:</p>
                      <ul className="mt-2 space-y-1 text-red-300">
                        <li>• Poor investor meeting conversion (60% vs 80%)</li>
                        <li>• Weak product-market fit validation</li>
                        <li>• Ineffective pitch deck and positioning</li>
                        <li>• Longer fundraising cycles (65 vs 45 days)</li>
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
