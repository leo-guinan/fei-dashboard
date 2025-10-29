'use client';

import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { FunnelStage } from '@/types';

Chart.register(...registerables);

interface FunnelChartProps {
  data: FunnelStage[];
  title: string;
}

export default function FunnelChart({ data, title }: FunnelChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    chartRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map(stage => stage.stage),
        datasets: [
          {
            label: 'Count',
            data: data.map(stage => stage.count),
            backgroundColor: 'rgba(34, 211, 238, 0.6)',
            borderColor: 'rgba(34, 211, 238, 1)',
            borderWidth: 1,
          },
          {
            label: 'Conversion Rate (%)',
            data: data.map(stage => stage.conversionRate),
            backgroundColor: 'rgba(16, 185, 129, 0.6)',
            borderColor: 'rgba(16, 185, 129, 1)',
            borderWidth: 1,
            yAxisID: 'y1',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: '#94a3b8',
            },
          },
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(255, 255, 255, 0.1)',
            },
            ticks: {
              color: '#94a3b8',
            },
          },
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: 'Count',
              color: '#94a3b8',
            },
            grid: {
              color: 'rgba(255, 255, 255, 0.1)',
            },
            ticks: {
              color: '#94a3b8',
            },
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            title: {
              display: true,
              text: 'Conversion Rate (%)',
              color: '#94a3b8',
            },
            grid: {
              drawOnChartArea: false,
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
