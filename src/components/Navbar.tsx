import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }: { isActive: boolean }): string =>
  `nav-link${isActive ? ' active' : ''}`;

function Navbar() {
  return (
    <header>
      <nav className="navbar navbar-dark bg-dark" aria-label="Main navigation">
        <div className="container">
          <span className="navbar-brand mb-0 h1">TaskManager</span>
          <ul className="nav">
            <li className="nav-item">
              <NavLink to="/tasks" className={linkClass}>Tasks</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;