import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="authentix-footer">
      <Container>
        <Row className="gy-4">
          <Col lg={5} md={6}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="brand-mark" aria-hidden="true">AX</span>
              <span className="brand-wordmark text-white fs-5">AUTHENTIX</span>
            </div>
            <p className="small mb-0" style={{ color: 'rgba(232, 241, 248, 0.78)', maxWidth: '380px' }}>
              A centralized university faculty portal designed to streamline student course
              certificate submissions, verification tracking, and manual review workflows.
            </p>
          </Col>

          <Col lg={3} sm={6}>
            <div className="footer-heading">Portal Navigation</div>
            <ul className="list-unstyled small mb-0 d-flex flex-column gap-2">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About AUTHENTIX</Link>
              </li>
              <li>
                <Link to="/signin">Faculty Sign In</Link>
              </li>
            </ul>
          </Col>

          <Col lg={4} sm={6}>
            <div className="footer-heading">Academic Information</div>
            <p className="small mb-1" style={{ color: 'rgba(232, 241, 248, 0.8)' }}>
              Department of Artificial Intelligence
            </p>
            <p className="small mb-0" style={{ color: 'rgba(232, 241, 248, 0.65)' }}>
              B.Tech AI &bull; Web Development with MERN Stack Lab
              <br />
              Frontend Prototype (No backend verification connected)
            </p>
          </Col>
        </Row>

        <hr className="footer-divider" />

        <Row className="align-items-center gy-2 small" style={{ color: 'rgba(232, 241, 248, 0.65)' }}>
          <Col md={6} className="text-center text-md-start">
            &copy; {currentYear} AUTHENTIX &mdash; Certificate Verification Portal
          </Col>
          <Col md={6} className="text-center text-md-end">
            Built with React.js, React Router &amp; Bootstrap
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
