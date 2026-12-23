import ServiceCard from './ServiceCard'
export default function SearchResults({ servicesError, servicesLoading, matchingServices, variant="detailed", totalResults }) {
 return (
        <section className="search-section" id="search-results">
            <div className="page-container">

              <h2>Search Results</h2>
              {variant === 'compact' &&
                !servicesLoading &&
                !servicesError && 
                matchingServices.length > 0 && (
                  <p className="search-preview-count">
                    Showing {matchingServices.length} of {totalResults} results
              </p>
            )}

            {/* Loading message */}

            {servicesLoading && (
                <p role="status">Loading services...</p>
              )}

            {/* Error message */}

              {servicesError && (
                <p role="alert">{servicesError}</p>
              )}

            {/* No results message */}

              {!servicesLoading &&
                !servicesError &&
                matchingServices.length === 0 && (
                  <p>
                    No services match your search. Try a different word.
                  </p>
                )}

                {/* Display matching service cards */}

              {!servicesLoading &&
                !servicesError &&
                matchingServices.length > 0 && (
                  <ul>
                    {matchingServices.map((service) => (
                      <ServiceCard
                        key={service.id}
                        service={service}
                        variant={variant}
                      />
                    ))}
                  </ul>
                )}

            </div>
          </section>
        )
}