import { Users, HandHeart, HeartPulse, CalendarDays } from 'lucide-react'
import { useState, useEffect } from 'react'
import './App.css'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import CategoryTile from './CategoryTile'
import ServiceCard from './ServiceCard'
import { supabase } from './lib/supabase'

const iconMap = {
  Users: Users,
  HandHeart: HandHeart,
  HeartPulse: HeartPulse,
  CalendarDays: CalendarDays
}
  
function App() {
  const siteName = 'Derbyshire Directory'
  const [query, setQuery] = useState('')
  const [liveCategories, setLiveCategories] = useState([])
  const [liveServices, setLiveServices] = useState([])
  const [servicesLoading, setServicesLoading] = useState(true)
  const [servicesError, setServicesError] = useState('')
  const searchTerm = query.trim().toLowerCase()
  const matchingServices = liveServices.filter((service) =>
    service.name.toLowerCase().includes(searchTerm) ||
    service.categories?.name?.toLowerCase().includes(searchTerm) ||
    service.description.toLowerCase().includes(searchTerm)
  )
  
useEffect(() => {
  async function getCategories() {
    const { data, error } = await supabase
    .from('categories')
    .select ('*')

  if (error) {
    console.error(error)
    return
  }

  setLiveCategories(data)
  }
  
  getCategories()
}, [])

useEffect(() => {
  async function getServices() {
    const { data, error } = await supabase
    .from('services')
    .select ('*, categories(name, slug)')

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

console.table(
  liveCategories.map(category => ({
    name: category.name,
    icon: category.icon,
    iconFound: Boolean(iconMap[category.icon])
  }))
)

console.log('Live services:', liveServices)

  return (
    <>
      <SiteHeader siteName={siteName} />
      
      <main>
        <section className="search-section">
          <div className="page-container">
            <h1>Search the Derbyshire Directory</h1>
            <p>Search for services, support and activities for children, young people and families.</p>
          </div>
          <div className="page-container search-form-container">
            <form onSubmit={(event) => event.preventDefault()}>
              <input value={query} onChange={(event) => setQuery(event.target.value)} type="text" id="search" name="search" placeholder="Search for services" />
              <button type="submit">Search</button>
            </form>
          </div>
        </section>

      {searchTerm !=='' && (
        <section className="search-section">
          <div className="page-container">
            <h2>Search Results</h2>
            {servicesLoading && (
              <p role="status">Loading Services ...</p>
            )}

            {!servicesLoading && !servicesError && matchingServices.length === 0 && (
              <p>No services match your search. Try a different word.</p>
            )}

            {servicesError && (
              <p role="alert">{servicesError}</p>
            )}
            <ul>
              {matchingServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
              ))}
            </ul>
            </div>
        </section>
      )}

        <section>
          <div className="page-container">
            <h2>Browse by category</h2>
            <ul className="category-grid">
            {liveCategories.map((category) => (
              <CategoryTile
                key={category.id}
                label={category.name}
                href={import.meta.env.BASE_URL + 'services?category=' + category.slug}
                Icon={iconMap[category.icon]}
              />
            ))}
            </ul>
          </div>
        </section>

        <SiteFooter siteName={siteName} />
      </main>
    </>
  )
}

export default App