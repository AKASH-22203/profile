
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";

function Navbar({ activeSection, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (section) => {
    onNavigate(section);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <button
        className="navbar-logo"
        onClick={() => handleNavigation("about")}
        aria-label="Go to About"
      >
        <span className="logo-mark">A.</span>
        <span>
          Akash<span className="logo-dot">.</span>
        </span>
      </button>

      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        {portfolio.navigation.map((item) => {
          const section = item.toLowerCase();

          return (
            <a
              key={item}
              href={`#${section}`}
              className={activeSection === section ? "active-link" : ""}
              onClick={(event) => {
                event.preventDefault();
                handleNavigation(section);
              }}
            >
              {item}
            </a>
          );
        })}

        <a
          href="#contact"
          className="nav-contact"
          onClick={(event) => {
            event.preventDefault();
            handleNavigation("contact");
          }}
        >
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      <button
        className="mobile-menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}

export default Navbar;
