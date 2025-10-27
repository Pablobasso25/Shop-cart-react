import { useContext } from "react";
import { Badge, Container, Nav, Navbar } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext";

export const NavBar = () => {
  const { listaCompras } = useContext(CarritoContext);

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fs-2">
            Carrito
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/" end>
                Compras
              </Nav.Link>
              <Nav.Link as={NavLink} to="/carrito">
                🛒 <Badge bg="secondary">{listaCompras.length}</Badge>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
