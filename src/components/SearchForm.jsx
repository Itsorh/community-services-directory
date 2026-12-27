import { Search } from 'lucide-react'

import { useNavigate } from 'react-router-dom'

export default function SearchForm({ query, setQuery }) {

  const navigate = useNavigate()

  return (
    <section className="search-section">
          <div className="page-container search-form-container">
            <form
              role="search"
              aria-label="Derbyshire Directory"
              onSubmit={(event) => {
                event.preventDefault()

                if (query.trim() !== '') {
                  navigate(`/services?q=${encodeURIComponent(query.trim())}`)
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