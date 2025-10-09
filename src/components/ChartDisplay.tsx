import React, { useEffect, useRef } from 'react';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

interface ChartDisplayProps {
  principal: number;
  interest: number;
  type: 'flat' | 'reducing' | 'fixed' | 'floating';
}

export default function ChartDisplay({ principal, interest, type }: ChartDisplayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  const colorSchemes = {
    flat: {
      colors: ['#fed7aa', '#fb923c'],
      gradient: ['#fed7aa', '#f97316']
    },
    reducing: {
      colors: ['#dbeafe', '#60a5fa'],
      gradient: ['#dbeafe', '#3b82f6']
    },
    fixed: {
      colors: ['#f3e8ff', '#c084fc'],
      gradient: ['#f3e8ff', '#a855f7']
    },
    floating: {
      colors: ['#d1fae5', '#34d399'],
      gradient: ['#d1fae5', '#10b981']
    }
  };

  useEffect(() => {
    if (!canvasRef.current) return;

    // Destroy existing chart
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 200);
    gradient.addColorStop(0, colorSchemes[type].gradient[0]);
    gradient.addColorStop(1, colorSchemes[type].gradient[1]);

    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        labels: ['Principal Amount', 'Interest Amount'],
        datasets: [{
          data: [principal, interest],
          backgroundColor: colorSchemes[type].colors,
          borderWidth: 0,
          hoverOffset: 8,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true,
              pointStyle: 'circle',
              font: {
                size: 12,
                weight: '500'
              }
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed;
                const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0) as number;
                const percentage = ((value / total) * 100).toFixed(1);
                return `${label}: ₹${value.toLocaleString()} (${percentage}%)`;
              }
            }
          }
        },
        cutout: '60%',
        animation: {
          animateRotate: true,
          duration: 1000
        }
      }
    };

    chartRef.current = new Chart(ctx, config);

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [principal, interest, type]);

  return (
    <div className="w-64 h-64 mx-auto">
      <canvas ref={canvasRef} width={256} height={256} />
    </div>
  );
}