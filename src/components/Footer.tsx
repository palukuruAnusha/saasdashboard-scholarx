import './Footer.scss';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo-link">
              <div className="logo-mark">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 12L12 4L20 12L12 20L4 12Z" fill="currentColor" />
                </svg>
              </div>
              <span>AuraCRM</span>
            </Link>
            <p>The AI platform engineered for scale. Build pipeline, accelerate deals, and compound revenue.</p>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h4>Platform</h4>
              <Link to="/platform">Features</Link>
              <Link to="/platform">Data Models</Link>
              <Link to="/platform">Security</Link>
              <Link to="/platform">Integrations</Link>
            </div>
            <div className="link-group">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <Link to="/customers">Customers</Link>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
            </div>
            <div className="link-group">
              <h4>Resources</h4>
              <Link to="/resources">Blog</Link>
              <Link to="/resources">Documentation</Link>
              <Link to="/resources">API Reference</Link>
              <Link to="/resources">Community</Link>
            </div>
            <div className="link-group">
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
              <a href="#">Security Statement</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AuraCRM Inc. All rights reserved.</p>
          <div className="social-links">
            <a href="#">Twitter</a>
            <a href="#">LinkedIn</a>
            <a href="#">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
