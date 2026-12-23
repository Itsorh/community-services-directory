export default function ServiceCard({ service, variant = "detailed" }) {
    return (
        <li className={`service-card service-card--${variant}`}>
                <h3>{service.name}</h3>
                <p>{service.categories?.name ?? 'Uncategorised'}</p>
                <p>
                    {variant === 'compact' && service.description.length > 160
                    ? service.description.slice(0, 160) + '...'
                    : service.descriotion}
                    </p>
        </li>
    )   
}