function SiteHeader({siteName}) {
  return (
    <header className="page-container site-header">
        <div className="site-branding">

          <div className="site-logo-container">
          <img src="src/assets/logo.svg" alt={`${siteName} logo`} className="site-logo" />
          </div>

          <div className="site-title">
          <a href="/">{siteName}</a>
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