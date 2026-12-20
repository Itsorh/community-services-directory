import { Link } from 'react-router-dom'

export default function NotFoundPage() {
    return (
        <>
        <section className="page-container">
            <h1>Page not found</h1>
            <p>This page does not exist. Please try and search again.</p>
            <Link to='/'>
                    <span>Return to Homepage</span>
            </Link>
        </section>
        </>
    )
}