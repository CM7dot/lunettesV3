import "./Navbar.css";
import logo from "../assets/logo.svg";
import { FiShoppingCart, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { useState, useEffect, useRef } from "react";

function Navbar({ cartCount, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
    setDropdownOpen(false);
  };

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setDropdownOpen((prev) => !prev);
  };

  const closeAll = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const scrollToSection = (id) => {
    closeAll();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCartClick = () => {
    closeAll();
    onCartClick();
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} ref={navRef}>
      <div className="nav-container">
        <img
          src={logo}
          alt="Logo"
          className="logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ cursor: "pointer" }}
        />

        <div
          className={`nav-overlay ${menuOpen ? "active" : ""}`}
          onClick={closeAll}
        />

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li
            className={`nav-item dropdown ${dropdownOpen ? "open" : ""}`}
            onClick={toggleDropdown}
          >
            <span>Produits</span>
            <FiChevronDown className="dropdown-arrow" />

            <ul className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
              <li
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToSection("nouveautes");
                }}
              >
                Nouveautés
              </li>
              <li
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToSection("lunettes-soleil");
                }}
              >
                Lunettes de soleil
              </li>
              <li
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToSection("lunettes-vue");
                }}
              >
                Lunettes de vue
              </li>
            </ul>
          </li>

          <li className="nav-item" onClick={() => scrollToSection("contact")}>
            Contact
          </li>

          <li className="cart" onClick={handleCartClick} aria-label="Ouvrir le panier">
            <FiShoppingCart />
            <span className="cart-badge">{cartCount}</span>
          </li>
        </ul>

        <button
          className={`menu-icon ${menuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
