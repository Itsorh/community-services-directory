import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'

export default function SiteHeader({siteName}) {
  return (
    <header className="page-container site-header">
        <div className="site-branding">

          <div className="site-logo-container">
            <Link to="/">
              <img src={logo} alt={`${siteName} logo`} className="site-logo" />
            </Link>
          </div>

          <button type="button" className="menu-button">
            <span className="menu-label">Menu</span>
            <span aria-hidden="true">☰</span>
          </button>
        
        </div>
    </header>
    )
}