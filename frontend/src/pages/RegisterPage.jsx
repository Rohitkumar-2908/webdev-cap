import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FormMessage } from '../components/UI';

export default function RegisterPage() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event) { event.preventDefault(); setError(''); setBusy(true); try { await register(form); navigate('/profile'); } catch (err) { setError(err.message); } finally { setBusy(false); } }
  return <div className="auth-page"><div className="auth-art register-art"><div className="brand"><span className="brand-mark">✓</span><span>Place<span>Mate</span></span></div><div className="auth-quote"><span className="eyebrow">Start with your profile.</span><h1>Make eligibility work for you.</h1><p>Keep your academic details in one place and see the right drives at the right time.</p></div><div className="auth-stamp">STUDENT ACCOUNT <span>•</span> STEP 01</div></div><div className="auth-panel"><div className="auth-panel-inner"><span className="eyebrow">Create account</span><h2>Put your name on the list.</h2><p className="muted">Student accounts can complete a profile and apply to eligible drives.</p><FormMessage error={error} /><form onSubmit={submit} className="stack-form"><label>Full name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required minLength="2" /></label><label>Campus email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label><label>Password<input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required minLength="6" /></label><button className="primary-button full" disabled={busy}>{busy ? 'Creating…' : 'Create student account'} <span>↗</span></button></form><p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p></div></div></div>;
}
