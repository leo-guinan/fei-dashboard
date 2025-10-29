'use client';

import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { Company } from '@/types';

Chart.register(...registerables);

interface ScatterChartProps {
  data: Company[];
  title: string;
}

export default function ScatterChart({ data, title }: ScatterChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Destroy existing chart
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    chartRef.current = new Chart(ctx, {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Companies',
            data: data.map(company => ({
              x: company.quality,
              y: company.velocity,
            })),
            backgroundColor: 'rgba(34, 211, 238, 0.6)',
            borderColor: 'rgba(34, 211, 238, 1)',
            borderWidth: 2,
            pointRadius: 8,
            pointHoverRadius: 10,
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
            title: {
              display: true,
              text: 'Quality Score',
              color: '#94a3b8',
            },
            grid: {
              color: 'rgba(255, 255, 255, 0.1)',
            },
            ticks: {
              color: '#94a3b8',
            },
          },
          y: {
            title: {
              display: true,
              text: 'Velocity Score',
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
