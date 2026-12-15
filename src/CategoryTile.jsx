function CategoryTile({ label, href, Icon }) {
  return (
            <li>
                <a href={href}>
                    <Icon className="category-icon" aria-hidden="true" />
                    <span>{label}</span>
                </a>
            </li>
  )
}

export default CategoryTile