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
            </div>
        </div> 
        </section>
    )
}