import User from '../models/User.js';
import StudentProfile from '../models/StudentProfile.js';
import Drive from '../models/Drive.js';
import Application from '../models/Application.js';
import { memory, newMemoryId } from './memoryStore.js';

let memoryMode = true;
export function setMemoryMode(value) { memoryMode = value; }
export function isMemoryMode() { return memoryMode; }
const plain = (value) => value?.toObject ? value.toObject() : value;
const same = (a, b) => String(a) === String(b);

export async function findUserByEmail(email) {
  if (memoryMode) return memory.users.find((item) => item.email === email.toLowerCase()) || null;
  return User.findOne({ email: email.toLowerCase() }).select('+password +refreshTokenHash');
}
export async function findUserById(userId) {
  if (memoryMode) return memory.users.find((item) => same(item._id, userId)) || null;
  return User.findById(userId).select('+password +refreshTokenHash');
}
export async function createUser(data) {
  if (memoryMode) {
    const user = { _id: newMemoryId('user'), ...data, createdAt: new Date().toISOString() };
    memory.users.push(user);
    return user;
  }
  return User.create(data);
}
export async function setRefreshTokenHash(userId, refreshTokenHash) {
  if (memoryMode) {
    const user = memory.users.find((item) => same(item._id, userId));
    if (user) user.refreshTokenHash = refreshTokenHash;
    return user;
  }
  return User.findByIdAndUpdate(userId, { refreshTokenHash }, { new: true }).select('+refreshTokenHash');
}

export async function findProfileByUser(userId) {
  if (memoryMode) return memory.profiles.find((item) => same(item.user, userId)) || null;
  return StudentProfile.findOne({ user: userId });
}
export async function upsertProfile(userId, data) {
  if (memoryMode) {
    let profile = memory.profiles.find((item) => same(item.user, userId));
    if (profile) Object.assign(profile, data);
    else { profile = { _id: newMemoryId('profile'), user: userId, ...data }; memory.profiles.push(profile); }
    return profile;
  }
  return StudentProfile.findOneAndUpdate({ user: userId }, { user: userId, ...data }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true });
}

export async function listDrives({ search = '', status = '' } = {}) {
  if (memoryMode) {
    return memory.drives.filter((drive) => (!status || drive.status === status) && (!search || `${drive.company} ${drive.role}`.toLowerCase().includes(search.toLowerCase()))).sort((a, b) => new Date(a.lastDate) - new Date(b.lastDate));
  }
  const query = {};
  if (status) query.status = status;
  if (search) query.$or = [{ company: new RegExp(search, 'i') }, { role: new RegExp(search, 'i') }];
  return Drive.find(query).sort({ lastDate: 1 });
}
export async function findDriveById(driveId) {
  if (memoryMode) return memory.drives.find((item) => same(item._id, driveId)) || null;
  return Drive.findById(driveId);
}
export async function createDrive(data) {
  if (memoryMode) { const drive = { _id: newMemoryId('drive'), ...data, createdAt: new Date().toISOString() }; memory.drives.push(drive); return drive; }
  return Drive.create(data);
}
export async function updateDrive(driveId, data) {
  if (memoryMode) { const drive = memory.drives.find((item) => same(item._id, driveId)); if (drive) Object.assign(drive, data); return drive; }
  return Drive.findByIdAndUpdate(driveId, data, { new: true, runValidators: true });
}
export async function deleteDrive(driveId) {
  if (memoryMode) { const index = memory.drives.findIndex((item) => same(item._id, driveId)); if (index < 0) return null; return memory.drives.splice(index, 1)[0]; }
  return Drive.findByIdAndDelete(driveId);
}

export async function findApplicationByStudentDrive(studentId, driveId) {
  if (memoryMode) return memory.applications.find((item) => same(item.student, studentId) && same(item.drive, driveId)) || null;
  return Application.findOne({ student: studentId, drive: driveId });
}
export async function createApplication(data) {
  if (memoryMode) { const application = { _id: newMemoryId('application'), ...data, createdAt: new Date().toISOString() }; memory.applications.push(application); return application; }
  return Application.create(data);
}
export async function findApplicationById(applicationId) {
  if (memoryMode) return memory.applications.find((item) => same(item._id, applicationId)) || null;
  return Application.findById(applicationId);
}
export async function listApplicationsByStudent(studentId) {
  if (memoryMode) return memory.applications.filter((item) => same(item.student, studentId)).sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt));
  return Application.find({ student: studentId }).sort({ appliedAt: -1 });
}
export async function listApplicationsByDrive(driveId) {
  if (memoryMode) return memory.applications.filter((item) => same(item.drive, driveId));
  return Application.find({ drive: driveId }).sort({ appliedAt: -1 });
}
export async function listAllApplications() {
  if (memoryMode) return memory.applications;
  return Application.find();
}
export async function updateApplication(applicationId, data) {
  if (memoryMode) { const application = memory.applications.find((item) => same(item._id, applicationId)); if (application) Object.assign(application, data); return application; }
  return Application.findByIdAndUpdate(applicationId, data, { new: true, runValidators: true });
}

export function serialize(value) { return plain(value); }
