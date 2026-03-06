import React from 'react';
import { useAppContext } from '../../context/AppContext';

const Allocation = () => {
  const { runAllocation, runInvigilation, seatingAllocations, invigilationAllocations } = useAppContext();

  const handleSeatingAllocation = () => {
    runAllocation();
  };

  const handleInvigilationAllocation = () => {
    runInvigilation();
  };

  return (
    <div className="space-y-6">
      <div className="bg-indigo-600 rounded-xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
        
        <h2 className="text-2xl font-bold mb-2">Automated Allocation Engine</h2>
        <p className="text-indigo-100 mb-6 max-w-2xl">
          Distribute students into rooms based on capacity and assign invigilators fairly based on duty load.
        </p>
        <div className="flex gap-4">
          <button
            onClick={handleSeatingAllocation}
            className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-bold hover:bg-indigo-50 transition shadow-md"
          >
            <i className="fa-solid fa-chess-board mr-2"></i>Run Seating Allocation
          </button>
          <button
            onClick={handleInvigilationAllocation}
            className="bg-indigo-800 text-white border border-indigo-500 px-6 py-3 rounded-lg font-bold hover:bg-indigo-900 transition shadow-md"
          >
            <i className="fa-solid fa-user-shield mr-2"></i>Assign Invigilators
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-800">Seating Plan</h3>
            <span className={`text-xs px-2 py-1 rounded ${seatingAllocations.length > 0 ? 'bg-green-100 text-green-700 font-bold' : 'bg-gray-100 text-gray-500'}`}>
              {seatingAllocations.length > 0 ? 'Generated' : 'Not Generated'}
            </span>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {seatingAllocations.length === 0 ? (
              <p className="text-sm text-gray-400 italic">Run allocation to see results...</p>
            ) : (
              seatingAllocations.map(alloc => (
                <div
                  key={alloc.roomId}
                  className="bg-gradient-to-r from-indigo-50 to-white p-3 rounded-lg border border-indigo-100 text-sm"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-indigo-900">{alloc.roomNo}</span>
                    <span className="text-xs bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded font-medium">
                      {alloc.students.length} Students
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {alloc.students.slice(0, 5).map(s => s.roll).join(', ')}
                    {alloc.students.length > 5 ? '...' : ''}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-800">Invigilation Duties</h3>
            <span className={`text-xs px-2 py-1 rounded ${invigilationAllocations.length > 0 ? 'bg-green-100 text-green-700 font-bold' : 'bg-gray-100 text-gray-500'}`}>
              {invigilationAllocations.length > 0 ? 'Assigned' : 'Not Assigned'}
            </span>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {invigilationAllocations.length === 0 ? (
              <p className="text-sm text-gray-400 italic">Run allocation to see results...</p>
            ) : (
              invigilationAllocations.map(alloc => (
                <div
                  key={alloc.roomId}
                  className="bg-gradient-to-r from-purple-50 to-white p-3 rounded-lg border border-purple-100 text-sm flex justify-between items-center"
                >
                  <div>
                    <span className="font-semibold text-purple-900">{alloc.roomNo}</span>
                    <span className="text-gray-400 mx-2">→</span>
                    <span className="text-purple-700 font-medium">{alloc.facultyName}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Allocation;