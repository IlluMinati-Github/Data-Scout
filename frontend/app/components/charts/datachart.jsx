// /frontend/app/components/charts/DataChart.jsx
'use client';

import { useRef, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, LineElement, PointElement } from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import anime from 'animejs';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  PointElement
);

const DataChart = ({ chartData }) => {
  const chartRef = useRef(null);
  
  // Use a different ref for the animation since it targets the canvas
  const canvasRef = useRef(null);

  useEffect(() => {
    // Only run animation on mount
    if (canvasRef.current) {
      anime({
        targets: canvasRef.current,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 800,
        easing: 'easeOutQuad',
      });
    }

    // Anime.js specific animation for chart elements (e.g., bars)
    // This is a more advanced technique, we can simplify for this MVP
    // by using a simple fade-in on the chart container.
  }, []);

  // Determine which chart component to render
  const renderChart = () => {
    switch (chartData.chart_type) {
      case 'bar':
        return <Bar data={chartData.data} options={{ responsive: true, maintainAspectRatio: false }} />;
      case 'line':
        return <Line data={chartData.data} options={{ responsive: true, maintainAspectRatio: false }} />;
      case 'pie':
        return <Pie data={chartData.data} options={{ responsive: true, maintainAspectRatio: false }} />;
      default:
        return <div className="text-center text-gray-500">Unsupported chart type.</div>;
    }
  };

  return (
    <div 
      ref={canvasRef}
      className="bg-slate-800/70 border border-slate-700 rounded-lg p-6 shadow-lg backdrop-blur-sm"
      style={{ opacity: 0 }} // Start with opacity 0 for the fade-in animation
    >
      <h3 className="text-xl font-semibold text-white mb-4">{chartData.title}</h3>
      <div className="w-full h-80">
        {renderChart()}
      </div>
    </div>
  );
};

export default DataChart;