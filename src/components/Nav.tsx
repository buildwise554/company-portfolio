import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";

const links = [
  { to: "/build", label: "Build" },
  { to: "/improve", label: "Improve" },
  { to: "/modernize", label: "Modernize" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="nav">
      <Logo />
      <nav className={`nav__links ${open ? "is-open" : ""}`} aria-label="Primary">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className="nav__link">
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="nav__actions">
        <NavLink to="/contact#call" className="btn btn--ghost btn--sm">
          <PhoneIcon />
          Book a Call
        </NavLink>
        <NavLink to="/contact" className="btn btn--solid btn--sm">
          Start a Project
          <ArrowIcon />
        </NavLink>
        <button
          className="nav__burger"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 3.8h2.4l1.2 3.1-1.6 1.6a13 13 0 0 0 5.9 5.9l1.6-1.6 3.1 1.2v2.4c0 .7-.6 1.3-1.3 1.3C10.4 18.7 5.3 13.6 4.2 5.1c0-.7.6-1.3 1.3-1.3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10 10 2M4 2h6v6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
