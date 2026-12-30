// Component react yang digunakan pada navbar setiap halaman (berulang)

import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { navLinks } from "../data/index";

const NavbarComponents = () => {
  const [changColor, setChangeColor] = useState(false);
  // fungsi windows untuk mengubah warna background navbar ketika scroll
  const changeBackground = () => {
    if (window.scrollY > 10) {
      setChangeColor(true);
    } else {
      setChangeColor(false);
    }
  };

  useEffect(() => {
    changeBackground();
    window.addEventListener("scroll", changeBackground);
    return () => {
      window.removeEventListener("scroll", changeBackground);
    };
  }, []);
  // End fungsi windows untuk mengubah warna background navbar ketika scroll
  return (
    <div>
      {/* Memanggil fungsi changColor */}
      <Navbar expand="lg" fixed="top" className={changColor ? "color-active" : ""}>
        <Container>
          <Navbar.Brand className="fs-3 fw-bold " style={{ color: "var(--color-warning)" }}>
            Teddy Hariyanto
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto text-center my-2 my-lg-0">
              {/* Arrow Function untuk mengloop index navLinks */}
              {navLinks.map((Link) => {
                const Icon = Link.Icon;
                return (
                  <div className="nav-link" key={Link.id}>
                    <NavLink to={Link.path} className={({ isActive, isPending }) => (isPending ? "pending" : isActive ? "active" : "")} end>
                      <Icon size={22} className="pe-2" />
                      {Link.name}
                    </NavLink>
                  </div>
                );
              })}
            </Nav>
            <div className="text-center pb-2 pb-lg-0">
              <button type="button" className="btn btn-outline-warning">
                Download My CV
              </button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
};

export default NavbarComponents;
