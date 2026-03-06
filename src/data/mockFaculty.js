export const mockFaculty = [];

const departments = ['CSE', 'ECE', 'ME', 'CE', 'EEE', 'Maths', 'Physics', 'Chemistry'];
const designations = ['Professor', 'Associate Prof', 'Assistant Prof'];
const facultyNames = [
  'Dr. Smith', 'Prof. Johnson', 'Dr. Williams', 'Prof. Brown', 'Dr. Davis',
  'Prof. Miller', 'Dr. Wilson', 'Prof. Moore', 'Dr. Taylor', 'Prof. Anderson',
  'Dr. Thomas', 'Prof. Jackson', 'Dr. White', 'Prof. Harris', 'Dr. Martin'
];

for (let i = 0; i < 15; i++) {
  mockFaculty.push({
    id: i + 1,
    name: facultyNames[i],
    dept: departments[i % departments.length],
    designation: designations[i % designations.length],
    duties: 0
  });
}