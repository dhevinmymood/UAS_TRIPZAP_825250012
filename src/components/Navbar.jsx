import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Collapse } from "bootstrap";
import Logo from "./Logo.jsx";
import { menuItems } from "../data/data.js";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false); // navbar jadi sticky + bayangan saat scroll
  const menuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // tutup menu mobile (collapse Bootstrap) saat pindah halaman
  useEffect(() => {
    Collapse.getInstance(menuRef.current)?.hide();
  }, [location.pathname]);

  return (
    <header className={`navbar-wrap ${scrolled ? "sticky" : ""}`}>
      <nav className="navbar navbar-expand-lg">
        <div className="container nav-inner">
          <Logo />

          {/* Tombol hamburger (Bootstrap collapse) */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainMenu"
            aria-controls="mainMenu"
            aria-expanded="false"
            aria-label="Menu"
          >
            <i className="fa-solid fa-bars" />
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainMenu" ref={menuRef}>
            <ul className="navbar-nav">
              {menuItems.map((item) =>
                item.sub ? (
                  /* Menu dengan dropdown Bootstrap */
                  <li key={item.label} className="nav-item dropdown">
                    <a
                      href="#"
                      className="nav-link dropdown-toggle"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      {item.label}
                    </a>
                    <ul className="dropdown-menu">
                      {item.sub.map((s) => (
                        <li key={s.label}>
                          {s.to.startsWith("/") ? (
                            <NavLink to={s.to} end className="dropdown-item">
                              {s.label}
                            </NavLink>
                          ) : (
                            <a href="#" className="dropdown-item" onClick={(e) => e.preventDefault()}>
                              {s.label}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  /* Menu biasa tanpa dropdown */
                  <li key={item.label} className="nav-item">
                    <a href="#" className="nav-link" onClick={(e) => e.preventDefault()}>
                      {item.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}