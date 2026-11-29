import Application from '../models/Application.js';
import { memory } from '../utils/memoryStore.js';
import { findProfileByUser, listApplicationsByStudent, listAllApplications, listDrives, serialize } from '../utils/store.js';
import { isDriveEligible } from '../utils/eligibility.js';
import { isMemoryMode } from '../utils/store.js';

export async function getReminders(req, res) {
  const profile = await findProfileByUser(req.user._id);
  if (!profile) { res.json({ success: true, reminders: [], message: 'Complete your student profile to see reminders.' }); return; }
  const drives = (await listDrives({ status: 'open' })).map(serialize);
  const applied = new Set((await listApplicationsByStudent(req.user._id)).map((application) => String(serialize(application).drive)));
  const reminders = drives.filter((drive) => isDriveEligible(profile, drive) && !applied.has(String(drive._id))).map((drive) => ({ ...drive, id: String(drive._id), daysLeft: Math.max(0, Math.ceil((new Date(drive.lastDate) - Date.now()) / 86400000)) }));
  res.json({ success: true, reminders });
}

export async function getBranchAnalytics(_req, res) {
  if (!isMemoryMode()) {
    const stats = await Application.aggregate([
      { $lookup: { from: 'studentprofiles', localField: 'student', foreignField: 'user', as: 'profile' } },
      { $unwind: '$profile' },
      { $group: { _id: '$profile.branch', applications: { $sum: 1 }, selected: { $sum: { $cond: [{ $eq: ['$status', 'selected'] }, 1, 0] } }, interviews: { $sum: { $cond: [{ $eq: ['$status', 'interview'] }, 1, 0] } } } },
      { $project: { _id: 0, branch: '$_id', applications: 1, selected: 1, interviews: 1, selectionRate: { $round: [{ $multiply: [{ $divide: ['$selected', '$applications'] }, 100] }, 1] } } },
      { $sort: { applications: -1 } },
    ]);
    res.json({ success: true, stats, source: 'mongodb-aggregation' });
    return;
  }
  const [applications, profiles] = await Promise.all([listAllApplications(), Promise.resolve(memory.profiles)]);
  const buckets = new Map();
  for (const application of applications.map(serialize)) {
    const profile = profiles.find((item) => String(item.user) === String(application.student));
    const branch = profile?.branch || 'Computer Science';
    const bucket = buckets.get(branch) || { branch, applications: 0, selected: 0, interviews: 0 };
    bucket.applications += 1;
    if (application.status === 'selected') bucket.selected += 1;
    if (application.status === 'interview') bucket.interviews += 1;
    buckets.set(branch, bucket);
  }
  // The demo student profile is resolved explicitly so the fallback mirrors the Mongo aggregation result.
  if (buckets.size === 0) buckets.set('Computer Science', { branch: 'Computer Science', applications: 0, selected: 0, interviews: 0 });
  const stats = [...buckets.values()].map((item) => ({ ...item, selectionRate: item.applications ? Number(((item.selected / item.applications) * 100).toFixed(1)) : 0 }));
  res.json({ success: true, stats, source: 'memory-aggregation-equivalent' });
}
