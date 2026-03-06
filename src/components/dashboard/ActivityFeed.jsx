import React from 'react';
import { useAppContext } from '../../context/AppContext';

const ActivityFeed = () => {
  const { students, rooms, faculty, invigilationAllocations, replacementRequests } = useAppContext();

  const pendingCount = replacementRequests.filter(r => r.status === 'Pending').length;
  const totalCapacity = rooms.reduce((sum, room) => sum + room.capacity, 0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h4 className="font-semibold text-gray-800 mb-4">Recent Activities</h4>
      <div className="space-y-4">
        <div className="flex gap-3 items-start p-3 bg-blue-50 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
            <i className="fa-solid fa-users"></i>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Students Registered</p>
            <p className="text-xs text-gray-500">{students.length} students across 6 branches</p>
            <p className="text-xs text-gray-400 mt-1">Today</p>
          </div>
        </div>
        
        <div className="flex gap-3 items-start p-3 bg-green-50 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
            <i className="fa-solid fa-door-open"></i>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Rooms Configured</p>
            <p className="text-xs text-gray-500">{rooms.length} rooms with total capacity of {totalCapacity} seats</p>
            <p className="text-xs text-gray-400 mt-1">Today</p>
          </div>
        </div>
        
        <div className="flex gap-3 items-start p-3 bg-purple-50 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 flex-shrink-0">
            <i className="fa-solid fa-chalkboard-user"></i>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Invigilation Assigned</p>
            <p className="text-xs text-gray-500">{invigilationAllocations.length} duties allocated to {faculty.length} faculty members</p>
            <p className="text-xs text-gray-400 mt-1">Today</p>
          </div>
        </div>
        
        <div className="flex gap-3 items-start p-3 bg-orange-50 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
            <i className="fa-solid fa-clock"></i>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Pending Requests</p>
            <p className="text-xs text-gray-500">{pendingCount} replacement requests awaiting approval</p>
            <p className="text-xs text-gray-400 mt-1">Requires Action</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;