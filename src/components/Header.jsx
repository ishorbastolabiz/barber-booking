import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="logo">Edge &amp; Fade</Link>
      </div>
    </header>
  )
}

export default Header
