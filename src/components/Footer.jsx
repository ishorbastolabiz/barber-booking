import { Link, useLocation } from 'react-router-dom'

function Footer() {
  const isAdmin = useLocation().pathname.startsWith('/admin')

  return (
    <footer className="site-footer">
      <div className="container">
        <p>123 Queen Street West, Toronto</p>
        <p>Demo site for a fictional business.</p>
        <nav className="footer-links" aria-label="Footer">
          <a href="https://ishorbastolabiz.github.io/barber-landing/">Main site</a>
          {isAdmin ? <Link to="/">Booking page</Link> : <Link to="/admin">Owner login</Link>}
        </nav>
      </div>
    </footer>
  )
}

export default Footer
