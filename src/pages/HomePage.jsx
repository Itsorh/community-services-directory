import Hero from '../components/Hero'
import SearchForm from '../components/SearchForm'
import SearchResults from '../components/SearchResults'
import CategoryGrid from '../components/CategoryGrid'

export default function HomePage({searchTerm, setQuery, servicesLoading, servicesError, matchingServices, liveCategories, siteName, query}) {
return (
    <>
    {/* Hero section */}

    <Hero siteName={siteName}/>

    {/* Search form */}

    <SearchForm setQuery={setQuery} query={query} searchTerm={searchTerm}/>

    {/* Search results */}

    {searchTerm !== '' && (
        <SearchResults servicesLoading={servicesLoading} servicesError={servicesError} matchingServices={matchingServices}/>
        )}

    {/* Browse by category */}

    <CategoryGrid liveCategories={liveCategories}/>
      </>
      )
      }