import bcrypt from 'bcrypt';
import { findUserByEmail, findUserById, createUser, setRefreshTokenHash, serialize } from '../utils/store.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/tokens.js';
import { httpError } from '../middleware/error.js';

const publicUser = (user) => {
  const value = serialize(user) || {};
  return { id: String(value._id), name: value.name, email: value.email, role: value.role };
};

function issueTokens(user) {
  return { accessToken: signAccessToken(user), refreshToken: signRefreshToken(user) };
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) throw httpError(400, 'Name, email, and password are required.');
  if (String(password).length < 6) throw httpError(400, 'Password must be at least 6 characters.');
  const normalizedEmail = String(email).trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) throw httpError(400, 'Enter a valid email address.');
  if (await findUserByEmail(normalizedEmail)) throw httpError(409, 'An account with that email already exists.');
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await createUser({ name: String(name).trim(), email: normalizedEmail, password: passwordHash, role: 'student', refreshTokenHash: null });
  const tokens = issueTokens(user);
  await setRefreshTokenHash(user._id, await bcrypt.hash(tokens.refreshToken, 10));
  res.status(201).json({ success: true, user: publicUser(user), ...tokens });
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) throw httpError(400, 'Email and password are required.');
  const user = await findUserByEmail(String(email).trim().toLowerCase());
  if (!user || !(await bcrypt.compare(password, user.password))) throw httpError(401, 'Invalid email or password.');
  const tokens = issueTokens(user);
  await setRefreshTokenHash(user._id, await bcrypt.hash(tokens.refreshToken, 10));
  res.json({ success: true, user: publicUser(user), ...tokens });
}

export async function refresh(req, res) {
  const { refreshToken } = req.body;
  if (!refreshToken) throw httpError(400, 'Refresh token is required.');
  let payload;
  try { payload = verifyRefreshToken(refreshToken); } catch { throw httpError(401, 'Invalid or expired refresh token.'); }
  const user = await findUserById(payload.sub);
  if (!user || !user.refreshTokenHash || !(await bcrypt.compare(refreshToken, user.refreshTokenHash))) throw httpError(401, 'Refresh token has been revoked.');
  const tokens = issueTokens(user);
  await setRefreshTokenHash(user._id, await bcrypt.hash(tokens.refreshToken, 10));
  res.json({ success: true, user: publicUser(user), ...tokens });
}

export async function logout(req, res) {
  await setRefreshTokenHash(req.user._id, null);
  res.json({ success: true, message: 'Signed out successfully.' });
}

export async function me(req, res) {
  res.json({ success: true, user: publicUser(req.user) });
}
