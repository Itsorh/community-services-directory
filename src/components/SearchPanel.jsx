import { Link } from 'react-router-dom'
import SearchForm from './SearchForm'
import SearchResults from './SearchResults'

export default function SearchPanel({searchTerm, setQuery, servicesLoading, servicesError, matchingServices, query, totalResults}) {
    
    return (
        <div className="page-container search-panel">
            {/* Search form */}

            <SearchForm setQuery={setQuery} query={query} searchTerm={searchTerm}/>

            {/* Search results */}

            {searchTerm.length >= 2 && (
                <>

                    <SearchResults 
                    servicesLoading={servicesLoading} 
                    servicesError={servicesError} 
                    matchingServices={matchingServices} 
                    totalResults={totalResults}
                    variant="compact"
                    />

                    {!servicesLoading && !servicesError && totalResults > 0 && (
                    <Link 
                    to={`/services?q=${encodeURIComponent(searchTerm)}`}
                    className="view-all-results">
                    
                    View all {totalResults} results
                    </Link>
                    )}
                </>
            )}
        </div>
    )
}