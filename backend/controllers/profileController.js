import { findProfileByUser, upsertProfile, serialize } from '../utils/store.js';
import { httpError } from '../middleware/error.js';

function cleanProfile(body) {
  const data = {
    cgpa: Number(body.cgpa),
    branch: String(body.branch || '').trim(),
    backlogs: Number(body.backlogs),
    graduationYear: Number(body.graduationYear),
    phone: String(body.phone || '').trim(),
    skills: Array.isArray(body.skills) ? body.skills.map((skill) => String(skill).trim()).filter(Boolean) : [],
    bio: String(body.bio || '').trim(),
  };
  if (!data.branch || !Number.isFinite(data.cgpa) || !Number.isFinite(data.backlogs) || !Number.isFinite(data.graduationYear)) throw httpError(400, 'CGPA, branch, backlogs, and graduation year are required.');
  if (data.cgpa < 0 || data.cgpa > 10) throw httpError(400, 'CGPA must be between 0 and 10.');
  if (data.backlogs < 0 || data.backlogs > 99) throw httpError(400, 'Backlogs must be between 0 and 99.');
  if (data.graduationYear < 2020 || data.graduationYear > 2100) throw httpError(400, 'Graduation year must be between 2020 and 2100.');
  return data;
}

export async function getProfile(req, res) {
  const profile = await findProfileByUser(req.user._id);
  res.json({ success: true, profile: serialize(profile) });
}

export async function updateProfile(req, res) {
  const profile = await upsertProfile(req.user._id, cleanProfile(req.body));
  res.json({ success: true, profile: serialize(profile), message: 'Profile updated.' });
}
