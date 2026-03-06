import React from 'react';
import { useAppContext } from '../../context/AppContext';

const FacultyReport = () => {
  const { faculty } = useAppContext();

  const sortedFaculty = [...faculty].sort((a, b) => b.duties - a.duties);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
            <th className="px-4 py-3 font-medium">Faculty Name</th>
            <th className="px-4 py-3 font-medium">Department</th>
            <th className="px-4 py-3 font-medium">Designation</th>
            <th className="px-4 py-3 font-medium">Total Duties</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="text-sm text-gray-700 divide-y divide-gray-100">
          {sortedFaculty.map(f => {
            let statusClass = 'text-green-600';
            let statusText = 'Active';
            if (f.duties === 0) {
              statusClass = 'text-gray-400';
              statusText = 'Available';
            } else if (f.duties > 3) {
              statusClass = 'text-orange-600';
              statusText = 'Heavy Load';
            }

            return (
              <tr key={f.id} className="hover:bg-gray-50 border-b border-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{f.name}</td>
                <td className="px-4 py-3">
                  <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">{f.dept}</span>
                </td>
                <td className="px-4 py-3 text-gray-600 text-sm">{f.designation}</td>
                <td className="px-4 py-3">
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs font-bold">{f.duties}</span>
                </td>
                <td className={`px-4 py-3 ${statusClass}`}>
                  <i className="fa-solid fa-circle text-xs mr-1"></i>{statusText}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default FacultyReport;