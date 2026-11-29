import bcrypt from 'bcrypt';

export const memory = {
  users: [],
  profiles: [],
  drives: [],
  applications: [],
};

const id = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
const daysFromNow = (days) => new Date(Date.now() + days * 86400000).toISOString();

export async function seedMemory() {
  if (memory.users.length) return;
  const password = await bcrypt.hash('demo123', 10);
  const student = { _id: 'user-student', name: 'Aarav Mehta', email: 'student@demo.com', password, role: 'student', refreshTokenHash: null, createdAt: new Date().toISOString() };
  const officer = { _id: 'user-officer', name: 'Priya Nair', email: 'officer@demo.com', password, role: 'officer', refreshTokenHash: null, createdAt: new Date().toISOString() };
  const admin = { _id: 'user-admin', name: 'Admin Desk', email: 'admin@demo.com', password, role: 'admin', refreshTokenHash: null, createdAt: new Date().toISOString() };
  memory.users.push(student, officer, admin);
  memory.profiles.push({ _id: id('profile'), user: student._id, cgpa: 8.6, branch: 'Computer Science', backlogs: 0, graduationYear: 2027, phone: '+91 98765 43210', skills: ['React', 'Node.js', 'MongoDB'], bio: 'Building thoughtful products for campus and beyond.' });
  memory.drives.push(
    { _id: 'drive-nova', company: 'Nova Systems', role: 'Frontend Engineer', description: 'Build accessible, high-performing product surfaces with a close-knit engineering team.', minCgpa: 7.5, allowedBranches: ['Computer Science', 'Information Technology'], maxBacklogs: 0, lastDate: daysFromNow(16), packageLpa: 12, location: 'Bengaluru · Hybrid', status: 'open', createdBy: officer._id, createdAt: new Date().toISOString() },
    { _id: 'drive-blue', company: 'BluePeak Analytics', role: 'Data Analyst', description: 'Turn campus and customer signals into decisions that teams can act on.', minCgpa: 8, allowedBranches: ['All'], maxBacklogs: 1, lastDate: daysFromNow(9), packageLpa: 9.5, location: 'Pune · On-site', status: 'open', createdBy: officer._id, createdAt: new Date().toISOString() },
    { _id: 'drive-arc', company: 'Arc Mobility', role: 'Backend Developer', description: 'Design reliable services that power the next generation of urban mobility.', minCgpa: 8.8, allowedBranches: ['Computer Science'], maxBacklogs: 0, lastDate: daysFromNow(23), packageLpa: 14, location: 'Chennai · Hybrid', status: 'open', createdBy: officer._id, createdAt: new Date().toISOString() },
  );
  memory.applications.push({ _id: id('application'), student: student._id, drive: 'drive-nova', status: 'interview', history: [{ status: 'applied', changedAt: daysFromNow(-8), note: 'Application received' }, { status: 'test', changedAt: daysFromNow(-4), note: 'Online assessment cleared' }, { status: 'interview', changedAt: daysFromNow(-1), note: 'Interview round scheduled' }], appliedAt: daysFromNow(-8), createdAt: daysFromNow(-8) });
}

export function newMemoryId(prefix) { return id(prefix); }
