function ServiceCard({ service }) {
    return (
        <li className="service-card">
                <h3>{service.name}</h3>
                <p>{service.categories?.name ?? 'Uncategorised'}</p>
                <p>{service.description}</p>
        </li>
    )   
}

export default ServiceCard