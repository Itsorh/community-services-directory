import { Users, HandHeart, HeartPulse, CalendarDays } from 'lucide-react'
import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import CategoryTile from './CategoryTile'
import ServiceCard from './ServiceCard'
import services from './data/services'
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
  const searchTerm = query.trim().toLowerCase()
  const matchingServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm) ||
    service.category.toLowerCase().includes(searchTerm) ||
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

console.table(
  liveCategories.map(category => ({
    name: category.name,
    icon: category.icon,
    iconFound: Boolean(iconMap[category.icon])
  }))
)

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
            {matchingServices.length === 0 && (
              <p>No services match your search. Try a different word.</p>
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
                href={'/services?category=' + category.slug}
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