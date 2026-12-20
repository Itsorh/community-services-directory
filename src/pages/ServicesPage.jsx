import { useSearchParams } from 'react-router-dom'
import SearchResults from '../components/SearchResults'

export default function ServicesPage({liveServices, servicesLoading, servicesError, liveCategories}) {

const [searchParams] = useSearchParams()
const selectedCategory = searchParams.get('category')
const filteredServices = selectedCategory 
    ? liveServices.filter((service) =>
        service.categories?.slug === selectedCategory
        )
    : liveServices

const category = liveCategories.find((category) => 
        category.slug === selectedCategory)

console.log('Selected category:', selectedCategory)
console.log('Filtered services:', filteredServices)

return (
    <>
    <section className="page-container">
    <h1>{category?.name || 'Browse services'}</h1>
    <SearchResults servicesLoading={servicesLoading} servicesError={servicesError} matchingServices={filteredServices}/>
    </section>
    </>
    )
}