export const runSeatingAllocation = (students, rooms) => {
  if (students.length === 0 || rooms.length === 0) {
    return { allocations: [], allocatedCount: 0 };
  }

  const sortedStudents = [...students].sort((a, b) => a.roll.localeCompare(b.roll));
  let studentIndex = 0;
  const allocations = [];

  for (let i = 0; i < rooms.length; i++) {
    const room = rooms[i];
    const roomStudents = [];
    
    for (let j = 0; j < room.capacity; j++) {
      if (studentIndex < sortedStudents.length) {
        roomStudents.push(sortedStudents[studentIndex]);
        studentIndex++;
      } else {
        break;
      }
    }
    
    if (roomStudents.length > 0) {
      allocations.push({
        roomId: room.id,
        roomNo: room.no,
        building: room.building,
        students: roomStudents
      });
    }
  }

  return { allocations, allocatedCount: studentIndex };
};

export const runInvigilationAllocation = (allocations, faculty) => {
  if (allocations.length === 0) {
    return { allocations: [], updatedFaculty: faculty };
  }

  const invigilationAllocations = [];
  const sortedFaculty = [...faculty].sort((a, b) => a.duties - b.duties);
  let facultyIndex = 0;

  for (let i = 0; i < allocations.length; i++) {
    const alloc = allocations[i];
    
    if (facultyIndex >= sortedFaculty.length) {
      facultyIndex = 0;
    }
    
    const assignedFaculty = sortedFaculty[facultyIndex];
    
    invigilationAllocations.push({
      roomId: alloc.roomId,
      roomNo: alloc.roomNo,
      facultyId: assignedFaculty.id,
      facultyName: assignedFaculty.name
    });

    const facultyObj = faculty.find(f => f.id === assignedFaculty.id);
    if (facultyObj) {
      facultyObj.duties++;
    }
    
    facultyIndex++;
  }

  return { allocations: invigilationAllocations, updatedFaculty: faculty };
};