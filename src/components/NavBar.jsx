import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";

export const NavBar = () => {
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand as={Link} to={"/"} className="fs-2">
            Carrito
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <NavLink to={"/"} className={"nav-link"}>
                Compras
              </NavLink>
            </Nav>
            <NavLink to={"/carrito"} className={"nav-link"}>
              ✅
            </NavLink>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
