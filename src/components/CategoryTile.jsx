import { Link } from 'react-router-dom'
export default function CategoryTile({ label, href, Icon }) {
  return (
            <li>
                <Link to={href}>
                    <Icon className="category-icon" aria-hidden="true" />
                    <span>{label}</span>
                </Link>
            </li>
  )
}