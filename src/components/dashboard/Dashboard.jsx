import React from 'react';
import { useAppContext } from '../../context/AppContext';
import StatsCard from './StatsCard';
import ActivityFeed from './ActivityFeed';
import RoomChart from './RoomChart';
import FacultyChart from './FacultyChart';

const Dashboard = () => {
  const { students, rooms, faculty, replacementRequests } = useAppContext();

  const pendingCount = replacementRequests.filter(r => r.status === 'Pending').length;

  const stats = [
    { title: 'Total Students', value: students.length, icon: 'fa-users', color: 'blue' },
    { title: 'Total Rooms', value: rooms.length, icon: 'fa-door-open', color: 'green' },
    { title: 'Faculty Members', value: faculty.length, icon: 'fa-chalkboard-user', color: 'purple' },
    { title: 'Pending Requests', value: pendingCount, icon: 'fa-clock', color: 'orange' }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RoomChart />
        <FacultyChart />
      </div>

      <ActivityFeed />
    </div>
  );
};

export default Dashboard;