export const mockStudents = [];

const branches = ['CSE', 'ECE', 'ME', 'CE', 'EEE', 'IT'];
const names = ['Rahul', 'Priya', 'Amit', 'Sneha', 'Vikram', 'Anjali', 'Rohan', 'Deepika', 'Arjun', 'Kavya'];
const surnames = ['Kumar', 'Sharma', 'Singh', 'Patel', 'Reddy', 'Verma', 'Gupta', 'Joshi', 'Mehta', 'Nair'];

for (let i = 1; i <= 200; i++) {
  const branch = branches[i % branches.length];
  const name = names[i % names.length];
  const surname = surnames[i % surnames.length];
  const rollNum = String(i).padStart(3, '0');
  
  mockStudents.push({
    id: i,
    roll: `2023${branch}${rollNum}`,
    name: `${name} ${surname}`,
    branch: branch,
    sem: 5,
    section: String.fromCharCode(65 + (i % 3))
  });
}