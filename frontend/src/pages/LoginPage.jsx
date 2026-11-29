import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FormMessage } from '../components/UI';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: 'student@demo.com', password: 'demo123' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) { event.preventDefault(); setError(''); setBusy(true); try { await login(form); navigate(location.state?.from || '/'); } catch (err) { setError(err.message); } finally { setBusy(false); } }
  return <div className="auth-page"><div className="auth-art"><div className="brand"><span className="brand-mark">✓</span><span>Place<span>Mate</span></span></div><div className="auth-quote"><span className="eyebrow">Campus placement, made legible.</span><h1>Your next opportunity is already in reach.</h1><p>A calmer way to track eligibility, applications, and every round that follows.</p></div><div className="auth-stamp">EST. 2026 <span>•</span> PLACEMENT DESK</div></div><div className="auth-panel"><div className="auth-panel-inner"><span className="eyebrow">Sign in</span><h2>Back to the desk.</h2><p className="muted">Use your campus account to continue where you left off.</p><FormMessage error={error} /><form onSubmit={submit} className="stack-form"><label>Email address<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label><label>Password<input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required /></label><button className="primary-button full" disabled={busy}>{busy ? 'Checking…' : 'Open my desk'} <span>↗</span></button></form><div className="demo-hint"><strong>Preview accounts</strong><span>Student: student@demo.com · demo123</span><span>Officer: officer@demo.com · demo123</span></div><p className="auth-switch">New to PlaceMate? <Link to="/register">Create an account</Link></p></div></div></div>;
}
