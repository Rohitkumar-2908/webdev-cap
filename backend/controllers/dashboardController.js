import { findProfileByUser, listApplicationsByStudent, listAllApplications, listDrives, serialize } from '../utils/store.js';
import { isDriveEligible } from '../utils/eligibility.js';

export async function getSummary(req, res) {
  const drives = (await listDrives({})).map(serialize);
  const applications = await listAllApplications();
  if (req.user.role === 'student') {
    const profile = await findProfileByUser(req.user._id);
    const mine = await listApplicationsByStudent(req.user._id);
    const eligible = profile ? drives.filter((drive) => isDriveEligible(profile, drive)) : [];
    res.json({ success: true, summary: { role: req.user.role, eligibleDrives: eligible.length, applications: mine.length, interviews: mine.filter((item) => serialize(item).status === 'interview').length, selected: mine.filter((item) => serialize(item).status === 'selected').length, profileComplete: Boolean(profile) } });
    return;
  }
  const owned = req.user.role === 'admin' ? drives : drives.filter((drive) => String(drive.createdBy) === String(req.user._id));
  const relevantApps = req.user.role === 'admin' ? applications : applications.filter((application) => owned.some((drive) => String(drive._id) === String(serialize(application).drive)));
  res.json({ success: true, summary: { role: req.user.role, openDrives: owned.filter((drive) => drive.status === 'open').length, totalDrives: owned.length, applications: relevantApps.length, selected: relevantApps.filter((item) => serialize(item).status === 'selected').length } });
}
