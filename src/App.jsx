import React, { useState } from 'react';
import Sidebar from './components/common/Sidebar';
import Header from './components/common/Header';
import Toast from './components/common/Toast';
import Dashboard from './components/dashboard/Dashboard';
import Students from './components/students/Students';
import Rooms from './components/rooms/Rooms';
import Allocation from './components/allocation/Allocation';
import Attendance from './components/attendance/Attendance';
import Reports from './components/reports/Reports';
import PrintSheet from './components/attendance/PrintSheet';
import ReplacementModal from './components/reports/ReplacementList';
import { useAppContext } from './context/AppContext';

function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const { toast, showToast, closeToast } = useAppContext();

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'students':
        return <Students />;
      case 'rooms':
        return <Rooms />;
      case 'allocation':
        return <Allocation />;
      case 'attendance':
        return <Attendance />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />
      
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header currentTab={currentTab} />
        
        <div id="content-area" className="flex-1 overflow-y-auto p-8 relative">
          {renderContent()}
        </div>
      </main>

      <PrintSheet />
      <ReplacementModal />
      
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={closeToast} 
        />
      )}
    </div>
  );
}

export default App;