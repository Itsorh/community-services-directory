import { useState } from 'react'
import './App.css'
import { Users, HandHeart, HeartPulse, CalendarDays } from 'lucide-react'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import CategoryTile from './CategoryTile'
import ServiceCard from './ServiceCard'

const categories = [
  {
    id:'children-and-families',
    label: 'Children and families',
    href: '/services?category=children-and-families',
    Icon: Users,

  },
  {
    id:'adult-services',
    label: 'Adult services',
    href: '/services?category=adult-services',
    Icon: HandHeart,
  },
  {
    id:'health-and-wellbeing',
    label: 'Health and wellbeing',
    href: '/services?category=health-and-wellbeing',
    Icon: HeartPulse,
  },
  {
    id:'community-activities',
    label: 'Community activities',
    href: '/services?category=community-activities',
    Icon: CalendarDays,
  },
]

const services = [
  {
    id: 'service-1',
    name: 'Ofsted Registered Childminder',
    category: 'children-and-families',
    description: 'Search for an Ofsted registered childminder in Derbyshire.',
  },
  {
    id: 'service-2',
    name: '2 and 3 Year Old Funding',
    category: 'children-and-families',
    description: 'Find out about 2 and 3 year old funding for childcare in Derbyshire.',
  },
  {
    id: 'service-3',
    name: 'Childcare Vouchers',
    category: 'children-and-families',
    description: 'Find out about childcare vouchers and how to use them in Derbyshire.',
  },
  {
    id: 'service-4',
    name: 'Wraparound Care',
    category: 'children-and-families',
    description: 'Search for Wraparound Care  in Derbyshire.',
  },
]

function App() {
  const siteName = 'Derbyshire Directory'
  const [query, setQuery] = useState('')
  const searchTerm = query.trim().toLowerCase()
  const matchingServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm) ||
    service.category.toLowerCase().includes(searchTerm) ||
    service.description.toLowerCase().includes(searchTerm)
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
            {categories.map((category) => (
              <CategoryTile
                key={category.id}
                label={category.label}
                href={category.href}
                Icon={category.Icon}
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
