import { Users, HandHeart, HeartPulse, CalendarDays, Search } from 'lucide-react'
import { useState, useEffect } from 'react'
import './App.css'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import CategoryTile from './CategoryTile'
import ServiceCard from './ServiceCard'
import { supabase } from './lib/supabase'

// Category icons
const iconMap = {
  Users: Users,
  HandHeart: HandHeart,
  HeartPulse: HeartPulse,
  CalendarDays: CalendarDays
}

function App() {
  const siteName = 'Derbyshire Directory'

  // Application state
  const [query, setQuery] = useState('')
  const [liveCategories, setLiveCategories] = useState([])
  const [liveServices, setLiveServices] = useState([])
  const [servicesLoading, setServicesLoading] = useState(true)
  const [servicesError, setServicesError] = useState('')

  // Search and filter services
  const searchTerm = query.trim().toLowerCase()

  const matchingServices = liveServices.filter((service) =>
    service.name.toLowerCase().includes(searchTerm) ||
    service.categories?.name?.toLowerCase().includes(searchTerm) ||
    service.description.toLowerCase().includes(searchTerm)
  )

  // Retrieve categories from Supabase
  useEffect(() => {
    async function getCategories() {
      const { data, error } = await supabase
        .from('categories')
        .select('*')

      if (error) {
        console.error(error)
        return
      }

      setLiveCategories(data)
    }

    getCategories()
  }, [])

  // Retrieve services from Supabase
  useEffect(() => {
    async function getServices() {
      const { data, error } = await supabase
        .from('services')
        .select('*, categories(name, slug)')

      setServicesLoading(false)

      if (error) {
        console.error(error)
        setServicesError('Unable to load services. Please try again later.')
        return
      }

      setLiveServices(data)
    }

    getServices()
  }, [])

  // Debugging
  console.table(
    liveCategories.map(category => ({
      name: category.name,
      icon: category.icon,
      iconFound: Boolean(iconMap[category.icon])
    }))
  )

  console.log('Live services:', liveServices)
  console.log('Search query:', query)
  console.log('Search term:', searchTerm)
  console.log('Matching services:', matchingServices)

  return (
    <>
      <SiteHeader siteName={siteName} />

      <main>

        {/* Hero section */}

        <section className="hero">
          <div className="page-container-hero">
            <div className="site-title">
              <h1>
                <a href={import.meta.env.BASE_URL}>
                  Search the {siteName}
                </a>
              </h1>

              <p>
                Discover services, support and activities in your local
                community. Whether you're looking for support for yourself,
                a family member or someone you care for, the Derbyshire
                Directory is here to help you find what you need.
              </p>
            </div>
          </div>
        </section>

        {/* Search form */}

        <section className="search-section">
          <div className="page-container search-form-container">
            <form
              role="search"
              aria-label="Derbyshire Directory"
              onSubmit={(event) => {
                event.preventDefault()

                if (searchTerm !== '') {
                  document
                    .getElementById('search-results')
                    ?.scrollIntoView()
                }
              }}
            >
              <div className="search-box">

                <label className="visually-hidden" htmlFor="search">
                  Search for services
                </label>

                <Search size={20} aria-hidden="true" />

                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  type="search"
                  id="search"
                  name="search"
                  placeholder="Search for services"
                />

                <button type="submit">Search</button>

              </div>
            </form>
          </div>
        </section>

        {/* Search results */}

        {searchTerm !== '' && (
          <section className="search-section" id="search-results">
            <div className="page-container">

              <h2>Search Results</h2>

              {/* Loading message */}

              {servicesLoading && (
                <p role="status">Loading services...</p>
              )}

              {/* Error message */}

              {servicesError && (
                <p role="alert">{servicesError}</p>
              )}

              {/* No results message */}

              {!servicesLoading &&
                !servicesError &&
                matchingServices.length === 0 && (
                  <p>
                    No services match your search. Try a different word.
                  </p>
                )}

              {/* Display matching service cards */}

              {!servicesLoading &&
                !servicesError &&
                matchingServices.length > 0 && (
                  <ul>
                    {matchingServices.map((service) => (
                      <ServiceCard
                        key={service.id}
                        service={service}
                      />
                    ))}
                  </ul>
                )}

            </div>
          </section>
        )}

        {/* Browse by category */}

        <section>
          <div className="page-container">
            <h2>Browse by category</h2>

            <ul className="category-grid">
              {liveCategories.map((category) => (
                <CategoryTile
                  key={category.id}
                  label={category.name}
                  href={
                    import.meta.env.BASE_URL +
                    'services?category=' +
                    category.slug
                  }
                  Icon={iconMap[category.icon]}
                />
              ))}
            </ul>
          </div>
        </section>

      </main>

      {/* Site footer */}

      <SiteFooter siteName={siteName} />
    </>
  )
}

export default App