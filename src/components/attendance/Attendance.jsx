import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

const Attendance = () => {
  const { seatingAllocations, invigilationAllocations, openPrintSheet } = useAppContext();
  const [selectedRoom, setSelectedRoom] = useState('');

  const handlePreview = () => {
    if (selectedRoom) {
      openPrintSheet(parseInt(selectedRoom));
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h3 className="font-semibold text-lg">Attendance Sheets</h3>
            <p className="text-sm text-gray-500">Generate and print room-wise attendance records.</p>
          </div>
          <div className="flex gap-2">
            <select
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none"
            >
              <option value="">Select Room...</option>
              {seatingAllocations.map(alloc => (
                <option key={alloc.roomId} value={alloc.roomId}>
                  {alloc.roomNo}
                </option>
              ))}
            </select>
            <button
              onClick={handlePreview}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
            >
              <i className="fa-solid fa-eye mr-2"></i>Preview
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                <th className="px-4 py-3 font-medium">Room</th>
                <th className="px-4 py-3 font-medium">Building</th>
                <th className="px-4 py-3 font-medium">Allocated Students</th>
                <th className="px-4 py-3 font-medium">Invigilator</th>
                <th className="px-4 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700 divide-y divide-gray-100">
              {seatingAllocations.map(alloc => {
                const invigilator = invigilationAllocations.find(i => i.roomId === alloc.roomId);
                return (
                  <tr key={alloc.roomId} className="hover:bg-gray-50 border-b border-gray-50">
                    <td className="px-4 py-3 font-medium text-indigo-600">{alloc.roomNo}</td>
                    <td className="px-4 py-3 text-gray-600">{alloc.building}</td>
                    <td className="px-4 py-3">
                      <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs font-medium">
                        {alloc.students.length}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {invigilator ? invigilator.facultyName : 'Unassigned'}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => openPrintSheet(alloc.roomId)}
                        className="text-indigo-600 hover:text-indigo-800 text-sm font-medium hover:underline"
                      >
                        <i className="fa-solid fa-eye mr-1"></i>View Sheet
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;