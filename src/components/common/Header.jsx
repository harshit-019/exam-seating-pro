import React from 'react';
import { useAppContext } from '../../context/AppContext';

const Header = ({ currentTab }) => {
  const { resetAllData } = useAppContext();

  const titles = {
    dashboard: 'Dashboard',
    students: 'Student Management',
    rooms: 'Room Management',
    allocation: 'Allocation Engine',
    attendance: 'Attendance Sheets',
    reports: 'Reports & Analytics'
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
      <h2 id="page-title" className="text-xl font-semibold text-gray-800">
        {titles[currentTab] || 'Dashboard'}
      </h2>
      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-400 hover:text-indigo-600 relative">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button
          onClick={resetAllData}
          className="text-xs text-red-500 hover:text-red-700 border border-red-200 px-3 py-1 rounded hover:bg-red-50"
        >
          Reset Data
        </button>
      </div>
    </header>
  );
};

export default Header;