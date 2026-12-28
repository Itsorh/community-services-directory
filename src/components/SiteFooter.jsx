export default function SiteFooter({siteName}) {

  return (
    <footer className="site-footer">
      <section className="page-container-footer">
        <div>
        <p>{siteName} &copy; {new Date().getFullYear()}</p>
        <p>A react demonstration website, only to develop coding knowledge and experience.</p>
        </div>
        <div>
            <ul>
                <li><a href="./privacy-policy">Privacy Policy</a></li>
                <li><a href="./terms-of-use">Terms of Use</a></li>
                <li><a href="./accessibility-statement">Accessibility Statement</a></li>
            </ul>
        </div>
      </section>

    </footer>
  )
}