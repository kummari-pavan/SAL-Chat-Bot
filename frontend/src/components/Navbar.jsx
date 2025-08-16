import { Link, useLocation } from "react-router-dom"
import "./Navbar.css"

const Navbar = () => {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🤖 MERN Chatbot
        </Link>

        <div className="nav-links">
          <Link to="/demo" className={`nav-link ${isActive("/demo") ? "active" : ""}`}>
            Demo
          </Link>
          <Link to="/admin" className={`nav-link ${isActive("/admin") ? "active" : ""}`}>
            Admin Panel
          </Link>
          <Link to="/test" className={`nav-link ${isActive("/test") ? "active" : ""}`}>
            Test Integration
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
