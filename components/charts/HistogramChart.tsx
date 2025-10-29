'use client';

import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { Company } from '@/types';

Chart.register(...registerables);

interface HistogramChartProps {
  data: Company[];
  title: string;
}

export default function HistogramChart({ data, title }: HistogramChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Create histogram bins for time to term sheet
    const bins = [0, 20, 30, 40, 50, 60, 70, 80, 90, 100];
    const binCounts = new Array(bins.length - 1).fill(0);
    
    data.forEach(company => {
      const timeToTermSheet = company.timeToTermSheet;
      for (let i = 0; i < bins.length - 1; i++) {
        if (timeToTermSheet >= bins[i] && timeToTermSheet < bins[i + 1]) {
          binCounts[i]++;
          break;
        }
      }
    });

    const labels = bins.slice(0, -1).map((bin, i) => `${bin}-${bins[i + 1]} days`);

    chartRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Number of Companies',
            data: binCounts,
            backgroundColor: 'rgba(34, 211, 238, 0.6)',
            borderColor: 'rgba(34, 211, 238, 1)',
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(255, 255, 255, 0.1)',
            },
            ticks: {
              color: '#94a3b8',
              maxRotation: 45,
            },
          },
          y: {
            title: {
              display: true,
              text: 'Number of Companies',
              color: '#94a3b8',
            },
            grid: {
              color: 'rgba(255, 255, 255, 0.1)',
            },
            ticks: {
              color: '#94a3b8',
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [data]);

  return (
    <div className="h-64">
      <canvas ref={canvasRef} />
    </div>
  );
}
