function SiteFooter({siteName}) {
  return (
    <footer className="site-footer">
      <section className="page-container-footer">
        <div>
        <p>{siteName} &copy; {new Date().getFullYear()}</p>
        </div>
        <div>
            <ul>
                <li><a href="/privacy-policy">Privacy Policy</a></li>
                <li><a href="/terms-of-use">Terms of Use</a></li>
                <li><a href="/accessibility-statement">Accessibility Statement</a></li>
            </ul>
        </div>
      </section>

    </footer>
  )
}

export default SiteFooter