import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { supabase } from './lib/supabase'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import NotFoundPage from './pages/NotFoundPage'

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

  console.log('Live services:', liveServices)
  console.log('Search query:', query)
  console.log('Search term:', searchTerm)
  console.log('Matching services:', matchingServices)

  return (
    <>
      {/* Site header*/}

      <SiteHeader siteName={siteName} />

      {/* HomePage*/}
    <main>
      <Routes>
      <Route path="/" element={<HomePage searchTerm={searchTerm} setQuery={setQuery} servicesLoading={servicesLoading} servicesError={servicesError} matchingServices={matchingServices} liveCategories={liveCategories} siteName={siteName} query={query} />} />
      <Route path='/services' element={<ServicesPage liveCategories={liveCategories} liveServices={liveServices} servicesLoading={servicesLoading} servicesError={servicesError}/>} />
      <Route path="*" element={<NotFoundPage />}/>
      </Routes>
    </main>
      {/* Site footer */}

      <SiteFooter siteName={siteName} />
    </>
  )
}

export default App