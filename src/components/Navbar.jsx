import "./Navbar.css";
import { useNavigate } from "react-router-dom";
// Import icons from the FontAwesome (fa) collection
import { FaHome, FaFootballBall, FaBriefcase, FaTv } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();

  // Define categories with their respective icons
  const navLinks = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "Sports", path: "/sports", icon: <FaFootballBall /> },
    { name: "Business", path: "/business", icon: <FaBriefcase /> },
    { name: "Entertainment", path: "/entertainment", icon: <FaTv /> },
  ];

  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        📰 NewsApp
      </h2>

      <div className="nav-right">
        {navLinks.map((link) => (
          <div 
            key={link.name} 
            className="nav-item" 
            onClick={() => navigate(link.path)}
          >
            {/* Render the icon and name together */}
            <span className="nav-icon">{link.icon}</span>
            <span className="nav-text">{link.name}</span>
          </div>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;