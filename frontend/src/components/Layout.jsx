import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icon } from './UI';

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-center">Loading PlaceMate…</div>;
  if (!user) return <NavigateToLogin />;
  return children;
}

function NavigateToLogin() {
  window.location.replace('/login');
  return null;
}

const navItems = [
  { to: '/', label: 'Overview', icon: 'grid', roles: ['student', 'officer', 'admin'] },
  { to: '/drives', label: 'Placement drives', icon: 'briefcase', roles: ['student', 'officer', 'admin'] },
  { to: '/applications', label: 'Applications', icon: 'check', roles: ['student'] },
  { to: '/profile', label: 'My profile', icon: 'user', roles: ['student'] },
  { to: '/analytics', label: 'Analytics', icon: 'chart', roles: ['officer', 'admin'] },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const roleLabel = user?.role === 'officer' ? 'Placement officer' : user?.role === 'admin' ? 'Administrator' : 'Student';
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">✓</span><span>Place<span>Mate</span></span></div>
      <div className="desk-label">Placement desk</div>
      <nav className="side-nav">{navItems.filter((item) => item.roles.includes(user?.role)).map((item) => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => isActive ? 'active' : ''}><Icon name={item.icon} /><span>{item.label}</span></NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="mini-note"><span className="eyebrow">Today’s prompt</span><p>Check the rule before you commit.</p></div><button className="logout-button" onClick={async () => { await logout(); navigate('/login'); }}>Sign out <span>↗</span></button></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div><span className="topbar-kicker">{roleLabel}</span><strong>{user?.name}</strong></div><div className="topbar-actions"><span className="online-dot" /> Desk is live <span className="avatar">{user?.name?.slice(0, 1).toUpperCase()}</span></div></header>
      <div className="content-wrap"><Outlet /></div>
    </main>
  </div>;
}
