import logo from './assets/logo.svg'
function SiteHeader({siteName}) {
  return (
    <header className="page-container site-header">
        <div className="site-branding">

          <div className="site-logo-container">
          <img src={logo} alt={`${siteName} logo`} className="site-logo" />
          </div>

          <div className="site-title">
          <a href={import.meta.env.BASE_URL}>{siteName}</a>
          </div>

          <button type="button" className="menu-button">
            Menu
            <span aria-hidden="true">☰</span>
          </button>
        
        </div>
    </header>
    )
}

export default SiteHeader