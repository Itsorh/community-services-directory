import { Link } from 'react-router-dom'
import CategoryIcon from './CategoryIcon'

export default function CategoryTile({ label, href, icon }) {
  return (
            <li>
                <Link to={href}>
                    <CategoryIcon name={icon} />
                    <span>{label}</span>
                </Link>
            </li>
  )
}