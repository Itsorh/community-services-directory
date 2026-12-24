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
  const siteName = 'Derbyshire Childrens Services Directory'

  // Application state
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [liveCategories, setLiveCategories] = useState([])
  const [previewServices, setPreviewServices] = useState([])
  const [previewLoading, setPreviewLoading] = useState(false)
  const [previewError, setPreviewError] = useState('')
  const [previewCount, setPreviewCount] = useState(0)

  // Search and filter services
  const searchTerm = debouncedQuery.trim().toLowerCase()

  useEffect(() => {
    const timer = setTimeout(() => {
        setDebouncedQuery(query)
    }, 400)

    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    if (searchTerm.length <2 ) {
      return
    }

    const controller = new AbortController()

    async function getPreviewServices() {
        setPreviewLoading(true)
        setPreviewError('')

        const { data, error, count } = await supabase
            .from('services')
            .select('id, name, description, categories(name, slug, icon)', {
              count: 'exact'
            })
            .textSearch('search_document', searchTerm, {
              config:'english',
              type: 'websearch'
            })
            .limit(3)
            .abortSignal(controller.signal)

        if (controller.signal.aborted) {
          return
        }

        setPreviewLoading(false)

        console.log('Database preview:', data)
        console.log('Database error:', error)
        console.log('Total matching services:', count)

        if (error) {
          setPreviewError('Unable to load search results.')
          return
        }

        setPreviewServices(data)
        setPreviewCount(count)
    }

    getPreviewServices()

    return () => controller.abort()

  }, [searchTerm])

  // Retrieve categories from Supabase
  useEffect(() => {
    async function getCategories() {
      const { data, error } = await supabase
        .from('categories')
        .select('id, name, slug, icon')

      if (error) {
        console.error(error)
        return
      }

      setLiveCategories(data)
    }

    getCategories()
  }, [])

  return (
    <>
      {/* Site header*/}

      <SiteHeader siteName={siteName} />

      {/* HomePage*/}
    <main>
      <Routes>
      <Route path="/" element={<HomePage searchTerm={searchTerm} setQuery={setQuery} servicesLoading={previewLoading} servicesError={previewError} matchingServices={previewServices} liveCategories={liveCategories} siteName={siteName} query={query} totalResults={previewCount} />} />
      <Route path='/services' element={<ServicesPage siteName={siteName}/>} />
      <Route path="*" element={<NotFoundPage />}/>
      </Routes>
    </main>
      {/* Site footer */}

      <SiteFooter siteName={siteName} />
    </>
  )
}

export default App