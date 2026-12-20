import { Users, HandHeart, HeartPulse, CalendarDays } from 'lucide-react'
import CategoryTile from './CategoryTile'

export default function CategoryGrid({ liveCategories }) {

    // Category icons
    const iconMap = {
    Users: Users,
    HandHeart: HandHeart,
    HeartPulse: HeartPulse,
    CalendarDays: CalendarDays
    }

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
                    Icon={iconMap[category.icon]}
                    />
                ))}
                </ul>
            </div>
            </section>
            )
}