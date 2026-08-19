import { NavLink } from "react-router-dom";

export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <NavLink to="/" className={`logo ${inverted ? "logo--invert" : ""}`} aria-label="Buildwise home">
      <svg className="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="4" y="16" width="22" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <rect x="12" y="6" width="22" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      <span className="logo__word">Buildwise</span>
    </NavLink>
  );
}
