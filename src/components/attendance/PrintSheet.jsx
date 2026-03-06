import React from 'react';
import { useAppContext } from '../../context/AppContext';

const PrintSheet = () => {
  const { showPrintSheet, closePrintSheet, printData } = useAppContext();

  if (!showPrintSheet || !printData) return null;

  const { allocation, invigilator } = printData;

  return (
    <div id="printableArea" className="fixed inset-0 bg-white z-50 overflow-auto">
      <div className="max-w-4xl mx-auto p-8">
        <div className="border-b-2 border-black pb-4 mb-6 flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold uppercase">University Examination Attendance Sheet</h1>
            <p className="text-sm mt-1">Academic Year 2023-2024</p>
          </div>
          <div className="text-right">
            <p className="font-bold">Room: {allocation.roomNo} ({allocation.building})</p>
            <p>Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
        
        <table className="w-full border-collapse border border-black text-sm mb-8">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black px-2 py-2 w-12">S.No</th>
              <th className="border border-black px-2 py-2 w-32">Roll No</th>
              <th className="border border-black px-2 py-2">Name</th>
              <th className="border border-black px-2 py-2 w-32">Signature</th>
              <th className="border border-black px-2 py-2 w-20">Status</th>
            </tr>
          </thead>
          <tbody>
            {allocation.students.map((student, index) => (
              <tr key={student.id}>
                <td className="border border-black px-2 py-2 text-center">{index + 1}</td>
                <td className="border border-black px-2 py-2 font-medium">{student.roll}</td>
                <td className="border border-black px-2 py-2">{student.name}</td>
                <td className="border border-black px-2 py-2"></td>
                <td className="border border-black px-2 py-2 text-center">
                  <div className="w-4 h-4 border border-gray-400 inline-block"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between mt-12">
          <div className="w-1/3 border-t border-black pt-2">
            <p className="text-xs">Invigilator Signature</p>
            <p className="font-bold mt-4">{invigilator ? invigilator.facultyName : 'TBA'}</p>
          </div>
          <div className="w-1/3 border-t border-black pt-2 text-right">
            <p className="text-xs">Chief Superintendent</p>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center gap-4 no-print">
          <button
            onClick={() => window.print()}
            className="bg-indigo-600 text-white px-6 py-2 rounded shadow hover:bg-indigo-700"
          >
            <i className="fa-solid fa-print mr-2"></i>Print
          </button>
          <button
            onClick={closePrintSheet}
            className="bg-gray-500 text-white px-6 py-2 rounded shadow hover:bg-gray-600"
          >
            <i className="fa-solid fa-xmark mr-2"></i>Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrintSheet;