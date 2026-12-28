import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import Hero from '../components/Hero'
import CategoryGrid from '../components/CategoryGrid'
import SearchPanel from '../components/SearchPanel'

export default function HomePage({liveCategories, siteName}) {

  // Application state
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [previewServices, setPreviewServices] = useState([])
  const [previewLoading, setPreviewLoading] = useState(false)
  const [previewError, setPreviewError] = useState('')
  const [previewCount, setPreviewCount] = useState(0)

  const searchTerm = debouncedQuery.trim().toLowerCase()

  useEffect(() => {
    const timer = setTimeout(() => {
        setDebouncedQuery(query)
    }, 400)

    return () => clearTimeout(timer)
  }, [query])

useEffect(() => {
    if (searchTerm.length < 2) {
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
                config: 'english',
                type: 'websearch'
            })
            .limit(3)
            .abortSignal(controller.signal)

        if (controller.signal.aborted) {
            return
        }

        setPreviewLoading(false)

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

  return (
    <>
    {/* Hero section */}

    <Hero siteName={siteName}/>

    {/* Search Panel */}

    <SearchPanel 
      searchTerm={searchTerm} 
      setQuery={setQuery} 
      servicesLoading={previewLoading} 
      servicesError={previewError} 
      matchingServices={previewServices} 
      query={query} 
      totalResults={previewCount}
    />

    {/* Browse by category */}

    <CategoryGrid liveCategories={liveCategories}/>
      </>
      )
    }