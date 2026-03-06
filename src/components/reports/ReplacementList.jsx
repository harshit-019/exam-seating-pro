import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

const ReplacementList = () => {
  const { replacementRequests, approveReplacement, showReplacementModal, closeReplacementModal, 
          submitReplacementRequest, currentReplacementRoomId, faculty, openReplacementModal } = useAppContext();
  const [selectedFacultyId, setSelectedFacultyId] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = () => {
    if (!reason.trim()) return;
    
    const alloc = invigilationAllocations.find(a => a.roomId === currentReplacementRoomId);
    const newFaculty = faculty.find(f => f.id === parseInt(selectedFacultyId));
    
    submitReplacementRequest({
      roomId: currentReplacementRoomId,
      roomNo: alloc?.roomNo,
      originalFaculty: alloc?.facultyName,
      newFaculty: newFaculty?.name,
      reason
    });
    
    setReason('');
  };

  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 mb-4">Replacement Requests</h3>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {replacementRequests.length === 0 ? (
            <p className="text-sm text-gray-400 italic text-center py-4">No replacement requests.</p>
          ) : (
            replacementRequests.map(req => (
              <div
                key={req.id}
                className="border border-gray-200 rounded-lg p-3 bg-gray-50 hover:bg-gray-100 transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm font-bold text-gray-900">{req.roomNo}</p>
                    <p className="text-xs text-gray-600 mt-1">{req.originalFaculty} → {req.newFaculty}</p>
                  </div>
                  {req.status === 'Pending' ? (
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-medium">Pending</span>
                  ) : (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-medium">Approved</span>
                  )}
                </div>
                <p className="text-xs text-gray-500 italic mb-2">"{req.reason}"</p>
                {req.status === 'Pending' && (
                  <div className="flex justify-end">
                    <button
                      onClick={() => approveReplacement(req.id)}
                      className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                    >
                      Approve
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {showReplacementModal && (
        <div className="fixed inset-0 modal-overlay z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 mx-4">
            <h3 className="text-lg font-bold mb-4">Request Duty Replacement</h3>
            <p className="text-sm text-gray-600 mb-4">Select a faculty member to swap duties with.</p>
            <select
              value={selectedFacultyId}
              onChange={(e) => setSelectedFacultyId(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 mb-4"
            >
              {faculty.map(f => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.dept}) - {f.duties} duties
                </option>
              ))}
            </select>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 mb-4"
              rows="3"
              placeholder="Reason for replacement..."
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={closeReplacementModal}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ReplacementList;