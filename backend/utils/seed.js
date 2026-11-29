import bcrypt from 'bcrypt';
import { connectDatabase } from '../config/db.js';
import User from '../models/User.js';
import StudentProfile from '../models/StudentProfile.js';
import Drive from '../models/Drive.js';

const connected = await connectDatabase();
if (!connected) {
  console.log('Set MONGO_URI to seed MongoDB. The app already has preview demo data in memory mode.');
  process.exit(0);
}
const password = await bcrypt.hash('demo123', 10);
const officer = await User.findOneAndUpdate({ email: 'officer@demo.com' }, { name: 'Priya Nair', email: 'officer@demo.com', password, role: 'officer' }, { upsert: true, new: true, setDefaultsOnInsert: true });
const student = await User.findOneAndUpdate({ email: 'student@demo.com' }, { name: 'Aarav Mehta', email: 'student@demo.com', password, role: 'student' }, { upsert: true, new: true, setDefaultsOnInsert: true });
await StudentProfile.findOneAndUpdate({ user: student._id }, { user: student._id, cgpa: 8.6, branch: 'Computer Science', backlogs: 0, graduationYear: 2027, skills: ['React', 'Node.js', 'MongoDB'] }, { upsert: true, new: true, setDefaultsOnInsert: true });
await Drive.updateOne({ company: 'Nova Systems', role: 'Frontend Engineer' }, { company: 'Nova Systems', role: 'Frontend Engineer', description: 'Build accessible product surfaces with a close-knit engineering team.', minCgpa: 7.5, allowedBranches: ['Computer Science', 'Information Technology'], maxBacklogs: 0, lastDate: new Date(Date.now() + 16 * 86400000), packageLpa: 12, location: 'Bengaluru · Hybrid', status: 'open', createdBy: officer._id }, { upsert: true });
console.log('Demo data seeded. student@demo.com / demo123');
process.exit(0);
