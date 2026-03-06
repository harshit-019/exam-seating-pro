import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

const Rooms = () => {
  const { rooms, addRoom, deleteRoom } = useAppContext();
  const [formData, setFormData] = useState({ no: '', building: '', capacity: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    addRoom({
      no: formData.no,
      building: formData.building,
      capacity: parseInt(formData.capacity)
    });
    setFormData({ no: '', building: '', capacity: '' });
  };

  const totalCapacity = rooms.reduce((sum, room) => sum + room.capacity, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
          <h3 className="font-semibold text-lg mb-4">Add New Room</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Room Number</label>
              <input
                type="text"
                required
                value={formData.no}
                onChange={(e) => setFormData({ ...formData, no: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="e.g. Room 101"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Building</label>
              <input
                type="text"
                required
                value={formData.building}
                onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="e.g. Block A"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
              <input
                type="number"
                required
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="e.g. 60"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
            >
              Add Room
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-medium text-sm text-gray-700 mb-3">Quick Stats</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Capacity</span>
                <span className="font-medium">{totalCapacity}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Rooms Available</span>
                <span className="font-medium">{rooms.length}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-lg mb-4">Available Rooms</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rooms.map(room => (
              <div
                key={room.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition bg-gradient-to-br from-gray-50 to-white"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">{room.no}</h4>
                    <p className="text-xs text-gray-500">{room.building}</p>
                  </div>
                  <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded font-medium">
                    {room.capacity} seats
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <i className="fa-solid fa-users text-indigo-500"></i>
                  <span>Capacity: {room.capacity}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">ID: {room.id}</span>
                  <button
                    onClick={() => deleteRoom(room.id)}
                    className="text-xs text-red-500 hover:text-red-700 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rooms;