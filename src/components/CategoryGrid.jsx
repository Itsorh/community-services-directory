import CategoryTile from './CategoryTile'

export default function CategoryGrid({ liveCategories }) {

    return ( 
        <section>
            <div className="page-container">
                <h2>Browse by category</h2>

                <ul className="category-grid">
                {liveCategories.map((category) => (
                    <CategoryTile
                    key={category.id}
                    label={category.name}
                    href={'/services?category=' +
                        category.slug
                    }
                    icon={category.icon}
                    />
                ))}
                </ul>
            </div>
            </section>
            )
}