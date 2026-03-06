import React from 'react';
import { useAppContext } from '../../context/AppContext';

const Students = () => {
  const { students, addStudent } = useAppContext();

  const addMoreStudents = () => {
    const branches = ['CSE', 'ECE', 'ME', 'CE'];
    const names = ['Rahul', 'Priya', 'Amit', 'Sneha', 'Vikram'];
    const surnames = ['Kumar', 'Sharma', 'Singh', 'Patel', 'Reddy'];
    
    const currentCount = students.length;
    for (let i = 1; i <= 20; i++) {
      const newId = currentCount + i;
      const branch = branches[i % branches.length];
      const rollNum = String(newId).padStart(3, '0');
      addStudent({
        roll: `2023${branch}${rollNum}`,
        name: `${names[i % names.length]} ${surnames[i % surnames.length]}`,
        branch: branch,
        sem: 5,
        section: String.fromCharCode(65 + (i % 3))
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="font-semibold text-lg">Student Registry</h3>
            <p className="text-sm text-gray-500">Manage student data for examination</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={addMoreStudents}
              className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-100 transition"
            >
              <i className="fa-solid fa-plus mr-2"></i>Add More
            </button>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
              <i className="fa-solid fa-upload mr-2"></i>Upload CSV
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                <th className="px-4 py-3 font-medium">Roll No</th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Branch</th>
                <th className="px-4 py-3 font-medium">Semester</th>
                <th className="px-4 py-3 font-medium">Section</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700 divide-y divide-gray-100">
              {students.slice(0, 50).map(student => (
                <tr key={student.id} className="hover:bg-gray-50 border-b border-gray-50">
                  <td className="px-4 py-3 font-medium text-indigo-600">{student.roll}</td>
                  <td className="px-4 py-3">{student.name}</td>
                  <td className="px-4 py-3">
                    <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">{student.branch}</span>
                  </td>
                  <td className="px-4 py-3">{student.sem}</td>
                  <td className="px-4 py-3">
                    <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-xs font-medium">{student.section}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <p className="text-sm text-gray-500">Showing {students.length} students</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Students;