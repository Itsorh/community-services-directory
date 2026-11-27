import './App.css'
import logo from './assets/logo.svg'
function App() {

  const sitename = "Community Services Directory"
  const pageTitle = "Find local Services"
  const description = "Find local services for children, adults and families."
  return (
    <>
    <header className="site-header">
      <div className="site-branding">
      <img src={logo} alt="Derbyshire County Council Logo" className="site-logo" />
      </div>
      <div className="siteName">
        <a href="/" className="site-title">{sitename}</a>
      </div>
      <nav className="site-nav" aria-label="main navigation">
        <ul className="site-menu">
          <li><a href="/">Home</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/about">About us</a></li>
        </ul>
      </nav>

    </header>

    <main>
        <h1>{pageTitle}</h1>
        <p>{description}</p>
        <form action="/services" method="get">
          <label htmlFor="search">Search for services</label>
          <input type="text" id="search" name="search" placeholder="Search for services" />
          <button type="submit">Search</button>
        </form>
        <h2>Browse by category</h2>
        <ul>
          <li><a href="/services?category=health">Children and families</a></li>
          <li><a href="/services?category=education">Adult services</a></li>
          <li><a href="/services?category=employment">Health and wellbeing</a></li>
          <li><a href="/services?category=legal"> Communnity activities</a></li>
      </ul>
      </main>
      <footer>
        <p>{sitename} &copy; {new Date().getFullYear()}</p>
      </footer>
    </>
  )
}

export default App
