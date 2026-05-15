import { Link, NavLink, useNavigate } from 'react-router-dom';
import { authApi } from '../api';

export function AppLayout({ title, subtitle, children, actions }) {
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await authApi.logout();
    } finally {
      navigate('/login');
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar glass-panel">
        <Link to="/dashboard" className="brand">
          <span className="brand-mark">MB</span>
          <span>
            <strong>MyBank</strong>
            <small>Digital banking workspace</small>
          </span>
        </Link>
        <nav className="nav-row">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/transactions">Transfer</NavLink>
          <NavLink to="/recent-transactions">History</NavLink>
          <NavLink to="/accounts">Accounts</NavLink>
          <NavLink to="/create-account">Open account</NavLink>
          <NavLink to="/admin/customers">Admin</NavLink>
        </nav>
        <button type="button" className="button button-ghost" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="page-wrap">
        <section className="hero glass-panel">
          <div>
            <p className="eyebrow">Banking dashboard</p>
            <h1>{title}</h1>
            {subtitle ? <p className="hero-copy">{subtitle}</p> : null}
          </div>
          {actions ? <div className="hero-actions">{actions}</div> : null}
        </section>
        {children}
      </main>
    </div>
  );
}