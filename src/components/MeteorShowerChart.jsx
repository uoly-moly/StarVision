// src/components/MeteorShowerChart.jsx
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function MeteorShowerChart({ showerData }) {
  const chartData = {
    labels: showerData.map(shower => shower.name),
    datasets: [
      {
        label: 'Peak Meteors Per Hour (ZHR)',
        data: showerData.map(shower => shower.zhr),
        backgroundColor: 'rgba(34, 211, 238, 0.6)',
        borderColor: 'rgba(34, 211, 238, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Meteor Shower Intensity Comparison',
        color: '#FFFFFF',
        font: { size: 20 },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `Peak Rate: ${context.parsed.y} meteors/hr`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Zenithal Hourly Rate (ZHR)',
          color: '#9ca3af',
        },
        ticks: { color: '#9ca3af' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
      },
      x: {
        ticks: { color: '#9ca3af' },
        grid: { display: false },
      },
    },
  };

  return (
    <div className="bg-gray-900/30 p-4 md:p-8 rounded-2xl shadow-2xl border border-gray-700/50" style={{ height: '500px' }}>
      <Bar options={options} data={chartData} />
    </div>
  );
}