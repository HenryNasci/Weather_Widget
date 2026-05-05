import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" onClick={handleLinkClick}>
          <img src="/app_logo.png" alt="App Logo" className="navbar-logo" />
          <p className='navbar-text'>Weather Widget</p>
        </Link>
      </div>
      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>
      <ul className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
        <li>
          <Link to="/About" onClick={handleLinkClick}>
            About me
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
