import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import "./Navbar.css";

const links = [
  { to: "/", label: "Home", match: "home" },
  { to: "/#projects", label: "Projects", match: "projects" },
  { to: "/about", label: "About", match: "about" },
];

function isCurrentLink(match, pathname, hash) {
  if (match === "home") return pathname === "/" && hash !== "#projects";
  if (match === "projects") return pathname === "/" && hash === "#projects";
  if (match === "about") return pathname === "/about";
  return false;
}

// overlay is a prop. Home passes overlay so the links sit clear of the portrait.
export default function Navbar({ overlay = false }) {
  const { pathname, hash } = useLocation();
  const navClass = overlay ? "navbar navbar-overlay" : "navbar";

  return (
    <nav className={navClass}>
      <Link to="/" className="navbar-logo" aria-label="Home">
        <Logo />
      </Link>

      <ul className="navbar-links">
        {links.map((link) => {
          const current = isCurrentLink(link.match, pathname, hash);

          return (
            <li key={link.label}>
              <Link
                to={link.to}
                className={current ? "nav-link is-active" : "nav-link"}
                aria-current={current ? "page" : undefined}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
