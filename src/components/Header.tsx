import { Link } from 'react-router-dom';
import './Header.scss';
import { Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-container">
        <div className="logo-nav-group">
          <Link to="/" className="logo">
            {/* Simple dummy logo matching Attio style */}
            <div className="logo-mark">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 12L12 4L20 12L12 20L4 12Z" fill="currentColor" />
              </svg>
            </div>
            <span className="logo-text">AuraCRM</span>
          </Link>
          
          <nav className="desktop-nav">
            <Link to="/platform">Platform</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/customers">Customers</Link>
            <Link to="/resources">Resources</Link>
          </nav>
        </div>

        <div className="auth-actions">
          <button className="btn-primary">Start for free</button>
          <button className="mobile-menu-btn">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
