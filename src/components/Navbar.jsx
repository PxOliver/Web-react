import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {

  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">

      <div className="container">

        {/* BRAND */}
        <NavLink className="navbar-brand fw-bold" to="/" onClick={closeMenu}>
          Oliver HT
        </NavLink>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENU */}
        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>

          <ul className="navbar-nav ms-auto text-center gap-lg-3">

            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link " + (isActive ? "fw-bold text-white" : "")
                }
                to="/"
                onClick={closeMenu}
              >
                Inicio
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about" onClick={closeMenu}>
                Sobre mí
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/projects" onClick={closeMenu}>
                Proyectos
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact" onClick={closeMenu}>
                Contacto
              </NavLink>
            </li>

          </ul>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;