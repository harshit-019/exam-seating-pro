import React from 'react';
import { useAppContext } from '../../context/AppContext';
import FacultyReport from './FacultyReport';
import ReplacementList from './ReplacementList';
import FacultyDutyChart from './FacultyDutyChart';

const Reports = () => {
  const { showToast } = useAppContext();

  const handleExport = () => {
    showToast('Report exported as PDF!');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FacultyDutyChart />
        <ReplacementList />
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800">Detailed Faculty Duty Report</h3>
          <button
            onClick={handleExport}
            className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded hover:bg-green-100"
          >
            <i className="fa-solid fa-download mr-1"></i>Export
          </button>
        </div>
        <FacultyReport />
      </div>
    </div>
  );
};

export default Reports;