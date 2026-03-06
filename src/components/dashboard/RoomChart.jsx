import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { useAppContext } from '../../context/AppContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const RoomChart = () => {
  const { rooms } = useAppContext();

  const data = {
    labels: rooms.map(r => r.no),
    datasets: [{
      label: 'Capacity',
      data: rooms.map(r => r.capacity),
      backgroundColor: '#4f46e5',
      borderRadius: 4
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: true }
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h4 className="font-semibold text-gray-800 mb-4">Room Capacity Overview</h4>
      <div className="h-64">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default RoomChart;