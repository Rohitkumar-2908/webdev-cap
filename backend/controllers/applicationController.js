import { createApplication, findApplicationById, findApplicationByStudentDrive, findDriveById, findProfileByUser, findUserById, listApplicationsByDrive, listApplicationsByStudent, serialize, updateApplication } from '../utils/store.js';
import { isDriveEligible } from '../utils/eligibility.js';
import { httpError } from '../middleware/error.js';

async function enrich(applications) {
  return Promise.all(applications.map(async (application) => {
    const value = serialize(application);
    const drive = await findDriveById(value.drive);
    const student = await findUserById(value.student);
    return { ...value, id: String(value._id), student: student ? { id: String(student._id), name: student.name, email: student.email } : null, drive: drive ? serialize(drive) : null };
  }));
}

export async function applyToDrive(req, res) {
  const drive = await findDriveById(req.body.driveId || req.params.driveId);
  if (!drive) throw httpError(404, 'Placement drive not found.');
  const profile = await findProfileByUser(req.user._id);
  if (!profile) throw httpError(400, 'Complete your student profile before applying.');
  if (!isDriveEligible(profile, drive)) throw httpError(400, 'You are not eligible for this drive or the deadline has passed.');
  if (await findApplicationByStudentDrive(req.user._id, drive._id)) throw httpError(409, 'You have already applied to this drive.');
  const application = await createApplication({ student: req.user._id, drive: drive._id, status: 'applied', history: [{ status: 'applied', note: 'Application received', changedAt: new Date().toISOString() }], appliedAt: new Date().toISOString() });
  res.status(201).json({ success: true, application: serialize(application), message: 'Application submitted.' });
}

export async function getMyApplications(req, res) {
  const applications = await listApplicationsByStudent(req.user._id);
  res.json({ success: true, applications: await enrich(applications) });
}

export async function getDriveApplications(req, res) {
  const drive = await findDriveById(req.params.driveId);
  if (!drive) throw httpError(404, 'Placement drive not found.');
  if (req.user.role !== 'admin' && String(drive.createdBy) !== String(req.user._id)) throw httpError(403, 'Only the drive owner or an admin can view applicants.');
  const applications = await listApplicationsByDrive(req.params.driveId);
  res.json({ success: true, applications: await enrich(applications) });
}

export async function updateApplicationStatus(req, res) {
  const application = await findApplicationById(req.params.id);
  if (!application) throw httpError(404, 'Application not found.');
  const drive = await findDriveById(serialize(application).drive);
  if (!drive || (req.user.role !== 'admin' && String(drive.createdBy) !== String(req.user._id))) throw httpError(403, 'Only the drive owner or an admin can update status.');
  const status = String(req.body.status || '');
  if (!['applied', 'test', 'interview', 'selected'].includes(status)) throw httpError(400, 'Status must be applied, test, interview, or selected.');
  const current = serialize(application);
  const history = [...(current.history || []), { status, note: String(req.body.note || '').trim(), changedAt: new Date().toISOString() }];
  const updated = await updateApplication(req.params.id, { status, history });
  res.json({ success: true, application: serialize(updated) });
}
