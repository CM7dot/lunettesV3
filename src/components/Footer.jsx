import "./Footer.css";
import logo from "../assets/logo.svg";
import { FiInstagram, FiTwitter, FiFacebook } from "react-icons/fi";

function Footer() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-left">
          <img
            src={logo}
            alt="Logo"
            className="footer-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{ cursor: "pointer" }}
          />
          <span className="footer-text">© 2026 Novagirly</span>
        </div>

        <div className="footer-center">
          <span onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Accueil
          </span>
          <span onClick={() => scrollToSection("nouveautes")}>Produits</span>
          <span onClick={() => scrollToSection("contact")}>Contact</span>
        </div>

        <div className="footer-right">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FiInstagram />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
            <FiTwitter />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            <FiFacebook />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
