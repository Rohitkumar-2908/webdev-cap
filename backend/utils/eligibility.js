export function isDriveEligible(profile, drive) {
  if (!profile || !drive) return false;
  const branches = (drive.allowedBranches || []).map((branch) => branch.toLowerCase());
  const branchMatches = branches.includes('all') || branches.includes(String(profile.branch || '').toLowerCase());
  const deadline = new Date(drive.lastDate).getTime();
  return Number(profile.cgpa) >= Number(drive.minCgpa)
    && branchMatches
    && Number(profile.backlogs) <= Number(drive.maxBacklogs)
    && deadline >= Date.now()
    && drive.status !== 'closed';
}

export function eligibilityReasons(profile, drive) {
  const reasons = [];
  if (Number(profile.cgpa) < Number(drive.minCgpa)) reasons.push(`CGPA ${drive.minCgpa}+ required`);
  const branches = (drive.allowedBranches || []).map((branch) => branch.toLowerCase());
  if (!branches.includes('all') && !branches.includes(String(profile.branch || '').toLowerCase())) reasons.push(`Branch: ${(drive.allowedBranches || []).join(', ')}`);
  if (Number(profile.backlogs) > Number(drive.maxBacklogs)) reasons.push(`Maximum ${drive.maxBacklogs} backlog${drive.maxBacklogs === 1 ? '' : 's'}`);
  if (new Date(drive.lastDate).getTime() < Date.now() || drive.status === 'closed') reasons.push('Applications are closed');
  return reasons;
}
