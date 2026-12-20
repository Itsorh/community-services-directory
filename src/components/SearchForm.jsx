import { Search } from 'lucide-react'
export default function SearchForm({ query, setQuery, searchTerm }) {
  return (
    <section className="search-section">
          <div className="page-container search-form-container">
            <form
              role="search"
              aria-label="Derbyshire Directory"
              onSubmit={(event) => {
                event.preventDefault()

                if (searchTerm !== '') {
                  document
                    .getElementById('search-results')
                    ?.scrollIntoView()
                }
              }}
            >
              <div className="search-box">

                <label className="visually-hidden" htmlFor="search">
                  Search for services
                </label>

                <Search size={20} aria-hidden="true" />

                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  type="search"
                  id="search"
                  name="search"
                  placeholder="Search for services"
                />

                <button type="submit">Search</button>

              </div>
            </form>
          </div>
        </section>
        )
}