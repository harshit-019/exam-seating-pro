import React from 'react';

const Sidebar = ({ currentTab, setCurrentTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie' },
    { id: 'students', label: 'Students', icon: 'fa-users' },
    { id: 'rooms', label: 'Rooms', icon: 'fa-door-open' },
    { id: 'allocation', label: 'Allocation', icon: 'fa-chess-board' },
    { id: 'attendance', label: 'Attendance', icon: 'fa-file-signature' },
    { id: 'reports', label: 'Reports', icon: 'fa-file-invoice' }
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col z-20">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <div className="flex items-center gap-2 text-indigo-700 font-bold text-xl">
          <i className="fa-solid fa-graduation-cap"></i>
          <span>ExamSeating</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          {menuItems.map(item => (
            <li key={item.id}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentTab(item.id);
                }}
                className={`sidebar-item ${currentTab === item.id ? 'active' : ''}`}
              >
                <i className={`fa-solid ${item.icon} w-6`}></i>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
            A
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500">Exam Cell</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;