// src/components/ConstellationChart.jsx
import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import useAI from '../hooks/useAI';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ConstellationChart({ constellationName }) {
  const { loading, error, data, callAI } = useAI();
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    if (constellationName) {
      const prompt = `Generate a fictional dataset for the visibility of the constellation "${constellationName}" from Mumbai, India, for each month of the year. Visibility should be a score from 0 (not visible) to 10 (perfectly visible). Format the response as a valid JSON object with two keys: "labels" (an array of 3-letter month abbreviations) and "data" (an array of corresponding integer scores). Example: {"labels": ["Jan", "Feb", ...], "data": [2, 3, ...]}`;
      callAI(prompt);
    }
  }, [constellationName]);

  useEffect(() => {
    if (data) {
      try {
        const parsedData = JSON.parse(data);
        if (parsedData.labels && parsedData.data) {
          setChartData({
            labels: parsedData.labels,
            datasets: [{
              label: 'Monthly Visibility Score',
              data: parsedData.data,
              backgroundColor: 'rgba(34, 211, 238, 0.6)',
              borderColor: 'rgba(34, 211, 238, 1)',
              borderWidth: 1,
            }],
          });
        }
      } catch (e) {
        console.error("Failed to parse chart data:", e);
      }
    }
  }, [data]);

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: `Best Viewing Months for ${constellationName}`,
        color: '#FFFFFF',
        font: { size: 18 }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        ticks: { color: '#9ca3af' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      },
      x: {
        ticks: { color: '#9ca3af' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      },
    },
  };

  if (loading) return <div className="text-center p-4">Generating visibility chart...</div>;
  if (error) return <div className="text-red-400 text-center p-4">Could not load chart data.</div>;
  if (!chartData) return null;

  return (
    <div className="bg-gray-900/50 p-6 rounded-xl mt-6">
      <Bar options={options} data={chartData} />
    </div>
  );
}