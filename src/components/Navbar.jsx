import React from 'react';
import { Container, Nav, Navbar as BootstrapNavbar } from 'react-bootstrap';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  return (
    <BootstrapNavbar expand="md" variant="dark" className="authentix-navbar py-2" sticky="top">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/">
          <span className="brand-mark" aria-hidden="true">AX</span>
          <span className="d-flex flex-column lh-1">
            <span className="brand-wordmark fs-6">AUTHENTIX</span>
            <span className="brand-subtitle mt-1">University Verification Portal</span>
          </span>
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle aria-controls="main-navbar-nav" />

        <BootstrapNavbar.Collapse id="main-navbar-nav">
          <Nav className="ms-auto align-items-md-center gap-1 mt-3 mt-md-0">
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about">
              About
            </Nav.Link>
            <Nav.Link as={NavLink} to="/signin" className="nav-link-cta mt-2 mt-md-0 ms-md-2 text-center">
              Faculty Login
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
