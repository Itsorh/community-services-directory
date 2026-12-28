import SearchForm from '../components/SearchForm'
import { useSearchParams } from 'react-router-dom'
import Hero from '../components/Hero'
import SearchResults from '../components/SearchResults'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase';

export default function ServicesPage({ siteName }) {

const [results, setResults] = useState([])
const [resultsLoading, setResultsLoading] = useState(true)
const [resultsError, setResultsError] = useState('')
const [resultsCount, setResultsCount] = useState(0)
const [searchParams, setSearchParams] = useSearchParams()
const selectedCategory = searchParams.get('category')
const searchQuery = searchParams.get('q') || ''
const [query, setQuery] = useState(searchQuery)

useEffect(() => {
    const term = query.trim()

    if (term === searchQuery) return

    const timer = setTimeout(() => {
        setSearchParams(term ? { q: term } : {}, {
            replace: true
        })
    }, 400)

    return () => clearTimeout(timer)
}, [query, searchQuery, setSearchParams])

useEffect(() => {
    async function getResults() {
        setResultsLoading(true)
        setResultsError('')

        let request = supabase
            .from('services')
            .select('id, name, description, categories!inner(name, slug, icon)', {
                count: 'exact'
            })

        if (selectedCategory) {
            request = request.eq('categories.slug', selectedCategory)
        }

        if (searchQuery.trim() !== '') {
            request = request.textSearch('search_document', searchQuery.trim(), {
                config: 'english',
                type: 'websearch'
            })
        }

        const { data, error, count } = await request
            .order('id')
            .limit(20)

        setResultsLoading(false)

        if (error) {
            setResultsError('Unable to load services.')
            return
        }

        setResults(data)
        setResultsCount(count)
    }

    getResults()

}, [searchQuery, selectedCategory])



return (
    <>
    <Hero siteName={siteName}/>
    <section className="page-container search-panel">
        <SearchForm query={query} setQuery={setQuery}/>
    </section>
    <section className="page-container">
        <SearchResults servicesLoading={resultsLoading} servicesError={resultsError} matchingServices={results} totalResults={resultsCount}/>
    </section>
    </>
 )
}