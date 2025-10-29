'use client';

import { FEIWeight } from '@/types';

interface WeightSliderProps {
  weight: FEIWeight;
  onWeightChange: (metric: string, newWeight: number) => void;
}

export default function WeightSlider({ weight, onWeightChange }: WeightSliderProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newWeight = parseInt(e.target.value);
    onWeightChange(weight.metric, newWeight);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-300">{weight.metric}</label>
        <span className="text-sm text-cyan-400 font-mono">{weight.weight}%</span>
      </div>
      <input
        type="range"
        min="0"
        max="50"
        value={weight.weight}
        onChange={handleChange}
        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
        style={{
          background: `linear-gradient(to right, #22d3ee 0%, #22d3ee ${weight.weight * 2}%, #334155 ${weight.weight * 2}%, #334155 100%)`
        }}
      />
      <p className="text-xs text-slate-400">{weight.description}</p>
    </div>
  );
}
