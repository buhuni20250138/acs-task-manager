import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { isTokenExpired } from '../services/authService';

const linkClass = ({ isActive }: { isActive: boolean }): string =>
  `nav-link${isActive ? ' active' : ''}`;

function Navbar() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const navigate = useNavigate();

  const isLoggedIn = token !== null && !isTokenExpired(token);

  const handleLogout = () => {
    signOut();
    navigate('/login', { replace: true });
  };

  return (
    <header>
      <nav className="navbar navbar-dark bg-dark" aria-label="Main navigation">
        <div className="container flex-wrap gap-2">
          <span className="navbar-brand mb-0 h1">TaskManager</span>
          <ul className="nav">
            {isLoggedIn ? (
              <>
                <li className="nav-item">
                  <NavLink to="/tasks" className={linkClass}>Tasks</NavLink>
                </li>
                <li className="nav-item d-flex align-items-center ms-2">
                  <span className="text-light small me-2">{user?.username} ({user?.role})</span>
                  <button type="button" className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                    Log out
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <NavLink to="/login" className={linkClass}>Login</NavLink>
              </li>
            )}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;