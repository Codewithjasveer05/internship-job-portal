import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  useLocation(); // re-render navbar when route changes (to update login state)
  const isAdmin = Boolean(localStorage.getItem('adminToken'));

  const logout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">💼 JobPortal</Link>
      <div className="nav-links">
        <Link to="/">Opportunities</Link>
        {isAdmin ? (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin/applications">Applications</Link>
            <button className="btn btn-small btn-outline" onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/admin/login">Admin</Link>
        )}
      </div>
    </nav>
  );
}