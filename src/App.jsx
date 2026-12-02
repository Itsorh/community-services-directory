import './App.css'
import { Users, HandHeart, HeartPulse, CalendarDays } from 'lucide-react'

function App() {
  const siteName = 'Derbyshire Directory Reborn'

  return (
    <>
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

      <main>
        <section className="search-section">
          <div className="page-container">
            <h1>Search the Derbyshire Directory</h1>
            <p>Search for services, support and activities for children, young people and families.</p>
          </div>
          <div className="page-container search-form-container">
            <form action="/services" method="get">
              <input type="text" id="search" name="search" placeholder="Search for services" />
              <button type="submit">Search</button>
            </form>
          </div>
        </section>

        <section>
          <div className="page-container">
            <h2>Browse by category</h2>
            <ul className="category-grid">
              <li>
                <a href="/services?category=health">                <Users className="category-icon" aria-hidden="true" />
                <span>Children and families</span></a></li>
              <li>
                <a href="/services?category=education">
                <HandHeart className="category-icon" aria-hidden="true" />
                <span>Adult services</span></a>
              </li>
              <li>
                <a href="/services?category=employment">
                <HeartPulse className="category-icon" aria-hidden="true" />
                <span>Health and wellbeing</span></a>
              </li>
              <li>
                <a href="/services?category=legal">
                <CalendarDays className="category-icon" aria-hidden="true" />
                <span>Community activities</span></a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <section className="page-container">
        <p>{siteName} &copy; {new Date().getFullYear()}</p>
        </section>
      </footer>
    </>
  )
}

export default App
