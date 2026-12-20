export default function Hero({siteName}) {
    return (
        <section className='hero'>
        <div className="page-container-hero">
            <div className="site-title">
              <h1>
                <a href={import.meta.env.BASE_URL}>
                  {siteName}
                </a>
              </h1>

              <p className="strapline">
                Discover services, support and activities in your local
                community. Whether you're looking for support for yourself,
                a family member or someone you care for, the Derbyshire
                Directory is here to help you find what you need.
              </p>
            </div>
        </div> 
        </section>
    )
}