import { NavLink } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <Logo inverted />
          <p className="footer__tag">Technology built around real problems.</p>
        </div>
        <div className="footer__cols">
          <div>
            <p className="footer__label">Work</p>
            <NavLink to="/build">Build</NavLink>
            <NavLink to="/improve">Improve</NavLink>
            <NavLink to="/modernize">Modernize</NavLink>
          </div>
          <div>
            <p className="footer__label">Studio</p>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Buildwise</span>
        <span>Bring the problem. We’ll build around it.</span>
      </div>
    </footer>
  );
}
