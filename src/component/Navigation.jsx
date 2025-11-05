import React from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const navigate = useNavigate();

  return (
    <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark">
      <Container>
        {/* Use onClick to navigate instead of href to avoid full page reload */}
        <Navbar.Brand onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          My Poultry Farm Tracker
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate("/")}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate("/user")}>User</Nav.Link>
            <Nav.Link onClick={() => navigate("/sales")}>Sales</Nav.Link>
            <Nav.Link onClick={() => navigate("/health")}>Health</Nav.Link>
            <Nav.Link onClick={() => navigate("/feed")}>Feed</Nav.Link>
            <Nav.Link onClick={() => navigate("/bird")}>Bird</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
