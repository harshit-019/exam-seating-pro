import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockStudents } from '../data/mockStudents';
import { mockRooms } from '../data/mockRooms';
import { mockFaculty } from '../data/mockFaculty';
import { runSeatingAllocation, runInvigilationAllocation } from '../utils/allocationAlgorithms';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [seatingAllocations, setSeatingAllocations] = useState([]);
  const [invigilationAllocations, setInvigilationAllocations] = useState([]);
  const [replacementRequests, setReplacementRequests] = useState([]);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [printData, setPrintData] = useState(null);
  const [showPrintSheet, setShowPrintSheet] = useState(false);
  const [showReplacementModal, setShowReplacementModal] = useState(false);
  const [currentReplacementRoomId, setCurrentReplacementRoomId] = useState(null);

  useEffect(() => {
    initializeData();
  }, []);

  const initializeData = () => {
    setStudents(mockStudents);
    setRooms(mockRooms);
    setFaculty(mockFaculty);
    
    const { allocations } = runSeatingAllocation(mockStudents, mockRooms);
    setSeatingAllocations(allocations);
    
    const { allocations: invAllocations, updatedFaculty } = runInvigilationAllocation(
      allocations,
      [...mockFaculty]
    );
    setInvigilationAllocations(invAllocations);
    setFaculty(updatedFaculty);
    
    setReplacementRequests([
      {
        id: 1,
        roomId: 1,
        roomNo: 'Room 101',
        originalFaculty: 'Dr. Smith',
        newFaculty: 'Prof. Johnson',
        reason: 'Medical emergency',
        status: 'Pending'
      },
      {
        id: 2,
        roomId: 3,
        roomNo: 'Room 103',
        originalFaculty: 'Dr. Williams',
        newFaculty: 'Prof. Brown',
        reason: 'Conference attendance',
        status: 'Approved'
      }
    ]);
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' });
    }, 3000);
  };

  const closeToast = () => {
    setToast({ show: false, message: '', type: 'success' });
  };

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
    showToast('Student added successfully!');
  };

  const addRoom = (room) => {
    setRooms([...rooms, { ...room, id: Date.now() }]);
    showToast('Room added successfully!');
  };

  const deleteRoom = (id) => {
    setRooms(rooms.filter(r => r.id !== id));
    showToast('Room deleted successfully!');
  };

  const runAllocation = () => {
    const { allocations } = runSeatingAllocation(students, rooms);
    setSeatingAllocations(allocations);
    showToast(`Seating allocated for ${students.length} students!`);
    return allocations;
  };

  const runInvigilation = (allocations = seatingAllocations) => {
    const { allocations: invAllocations, updatedFaculty } = runInvigilationAllocation(
      allocations,
      [...faculty]
    );
    setInvigilationAllocations(invAllocations);
    setFaculty(updatedFaculty);
    showToast('Invigilation duties assigned!');
  };

  const submitReplacementRequest = (request) => {
    setReplacementRequests([...replacementRequests, { ...request, id: Date.now(), status: 'Pending' }]);
    showToast('Replacement request submitted!');
    setShowReplacementModal(false);
  };

  const approveReplacement = (reqId) => {
    setReplacementRequests(replacementRequests.map(req => 
      req.id === reqId ? { ...req, status: 'Approved' } : req
    ));
    showToast('Replacement approved!');
  };

  const openPrintSheet = (roomId) => {
    const allocation = seatingAllocations.find(a => a.roomId === roomId);
    const invigilator = invigilationAllocations.find(i => i.roomId === roomId);
    if (allocation) {
      setPrintData({ allocation, invigilator });
      setShowPrintSheet(true);
    }
  };

  const closePrintSheet = () => {
    setShowPrintSheet(false);
    setPrintData(null);
  };

  const openReplacementModal = (roomId) => {
    setCurrentReplacementRoomId(roomId);
    setShowReplacementModal(true);
  };

  const closeReplacementModal = () => {
    setShowReplacementModal(false);
    setCurrentReplacementRoomId(null);
  };

  const resetAllData = () => {
    initializeData();
    showToast('Data reset successfully!');
  };

  const value = {
    students,
    rooms,
    faculty,
    seatingAllocations,
    invigilationAllocations,
    replacementRequests,
    toast,
    showToast,
    closeToast,
    addStudent,
    addRoom,
    deleteRoom,
    runAllocation,
    runInvigilation,
    submitReplacementRequest,
    approveReplacement,
    openPrintSheet,
    closePrintSheet,
    showPrintSheet,
    printData,
    openReplacementModal,
    closeReplacementModal,
    showReplacementModal,
    currentReplacementRoomId,
    resetAllData
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};