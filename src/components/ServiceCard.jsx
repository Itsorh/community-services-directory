import CategoryIcon from "./CategoryIcon"

export default function ServiceCard({
    service,
    variant = "detailed"
}) {
    return (
        <li className={`service-card service-card--${variant}`}>
            <h3 className="service-card-title">
                <CategoryIcon name={service.categories?.icon} />
                {service.name}</h3>

            <h4>
                <strong>Category:</strong>{' '}
                </h4>

            <p>
                {service.categories?.name ?? 'Uncategorised'}
            </p>

            <h4>
                <strong>Description:</strong>
            </h4>

            <p>
                {variant === 'compact' && service.description?.length > 160
                    ? service.description.slice(0, 160) + '...'
                    : service.description}
            </p>
        </li>
    )
}