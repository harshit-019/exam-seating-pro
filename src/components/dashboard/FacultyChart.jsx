import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useAppContext } from '../../context/AppContext';

ChartJS.register(ArcElement, Tooltip, Legend);

const FacultyChart = () => {
  const { faculty } = useAppContext();

  const colors = [
    '#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444',
    '#8b5cf6', '#ec4899', '#6366f1', '#14b8a6', '#84cc16',
    '#f97316', '#0ea5e9', '#a855f7', '#d946ef', '#64748b'
  ];

  const data = {
    labels: faculty.map(f => f.name.split(' ')[1]),
    datasets: [{
      data: faculty.map(f => f.duties),
      backgroundColor: colors,
      borderWidth: 0
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'right',
        labels: { boxWidth: 12, font: { size: 10 } }
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h4 className="font-semibold text-gray-800 mb-4">Faculty Duty Distribution</h4>
      <div className="h-64">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default FacultyChart;