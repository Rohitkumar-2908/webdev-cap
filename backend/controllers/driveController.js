import { createDrive, deleteDrive, findDriveById, findProfileByUser, listApplicationsByStudent, listDrives, serialize, updateDrive } from '../utils/store.js';
import { isDriveEligible, eligibilityReasons } from '../utils/eligibility.js';
import { httpError } from '../middleware/error.js';

function cleanDrive(body) {
  const data = {
    company: String(body.company || '').trim(),
    role: String(body.role || '').trim(),
    description: String(body.description || '').trim(),
    minCgpa: Number(body.minCgpa),
    allowedBranches: Array.isArray(body.allowedBranches) ? body.allowedBranches.map((item) => String(item).trim()).filter(Boolean) : [],
    maxBacklogs: Number(body.maxBacklogs),
    lastDate: body.lastDate,
    packageLpa: body.packageLpa === '' || body.packageLpa === undefined ? undefined : Number(body.packageLpa),
    location: String(body.location || '').trim(),
    status: body.status === 'closed' ? 'closed' : 'open',
  };
  if (!data.company || !data.role || !data.description || !data.lastDate || !data.allowedBranches.length || !Number.isFinite(data.minCgpa) || !Number.isFinite(data.maxBacklogs)) throw httpError(400, 'Company, role, description, eligibility rules, and last date are required.');
  if (data.minCgpa < 0 || data.minCgpa > 10 || data.maxBacklogs < 0 || data.maxBacklogs > 99 || (data.packageLpa !== undefined && (data.packageLpa < 0 || data.packageLpa > 999))) throw httpError(400, 'Eligibility or compensation values are outside the allowed range.');
  if (Number.isNaN(new Date(data.lastDate).getTime())) throw httpError(400, 'Last date must be a valid date.');
  return data;
}

async function withStudentContext(drives, userId) {
  const profile = await findProfileByUser(userId);
  const applications = profile ? await listApplicationsByStudent(userId) : [];
  const appliedIds = new Set(applications.map((application) => String(serialize(application)._id)));
  return drives.map((drive) => {
    const value = serialize(drive);
    return { ...value, id: String(value._id), eligible: Boolean(profile && isDriveEligible(profile, value)), eligibilityReasons: profile ? eligibilityReasons(profile, value) : ['Complete your student profile first.'], applied: appliedIds.has(String(value._id)) };
  });
}

export async function getDrives(req, res) {
  const drives = await listDrives({ search: req.query.search || '', status: req.query.status || '' });
  const data = req.user?.role === 'student' ? await withStudentContext(drives, req.user._id) : drives.map((drive) => ({ ...serialize(drive), id: String(serialize(drive)._id) }));
  res.json({ success: true, drives: data });
}

export async function getDrive(req, res) {
  const drive = await findDriveById(req.params.id);
  if (!drive) throw httpError(404, 'Placement drive not found.');
  const data = req.user?.role === 'student' ? (await withStudentContext([drive], req.user._id))[0] : { ...serialize(drive), id: String(serialize(drive)._id) };
  res.json({ success: true, drive: data });
}

export async function createDriveController(req, res) {
  const drive = await createDrive({ ...cleanDrive(req.body), createdBy: req.user._id });
  res.status(201).json({ success: true, drive: serialize(drive) });
}

function canManage(req, drive) { return req.user.role === 'admin' || String(drive.createdBy) === String(req.user._id); }

export async function updateDriveController(req, res) {
  const existing = await findDriveById(req.params.id);
  if (!existing) throw httpError(404, 'Placement drive not found.');
  if (!canManage(req, existing)) throw httpError(403, 'Only the drive owner or an admin can edit this drive.');
  const drive = await updateDrive(req.params.id, cleanDrive({ ...serialize(existing), ...req.body }));
  res.json({ success: true, drive: serialize(drive) });
}

export async function deleteDriveController(req, res) {
  const existing = await findDriveById(req.params.id);
  if (!existing) throw httpError(404, 'Placement drive not found.');
  if (!canManage(req, existing)) throw httpError(403, 'Only the drive owner or an admin can delete this drive.');
  await deleteDrive(req.params.id);
  res.json({ success: true, message: 'Drive deleted.' });
}
