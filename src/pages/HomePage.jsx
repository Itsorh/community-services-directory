import Hero from '../components/Hero'
import CategoryGrid from '../components/CategoryGrid'
import SearchPanel from '../components/SearchPanel'

export default function HomePage({searchTerm, setQuery, servicesLoading, servicesError, matchingServices, liveCategories, siteName, query, totalResults}) {
return (
    <>
    {/* Hero section */}

    <Hero siteName={siteName}/>

    {/* Search Panel */}

    <SearchPanel searchTerm={searchTerm} setQuery={setQuery} servicesLoading={servicesLoading} servicesError={servicesError} matchingServices={matchingServices} query={query} totalResults={totalResults}/>

    {/* Browse by category */}

    <CategoryGrid liveCategories={liveCategories}/>
      </>
      )
      }