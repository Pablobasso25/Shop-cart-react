/* import { useContext } from "react";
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
}; */

// IMPORTACIÓN de useContext para CONSUMIR contextos
// useContext es el hook que permite ACCEDER al valor de un contexto
import { useContext } from "react";


import { Badge, Container, Nav, Navbar } from "react-bootstrap";

// IMPORTACIÓN de COMPONENTES de React Router
// Link: Componente para navegación SIN recargar la página (como <a> pero con router)
// NavLink: Como Link pero con estilos activos automáticamente
import { Link, NavLink } from "react-router-dom";

// IMPORTACIÓN del CONTEXTO del Carrito
import { CarritoContext } from "../context/CarritoContext";

// COMPONENTE de BARRA de NAVEGACIÓN
export const NavBar = () => {
  // CONSUMO del contexto del Carrito
  // useContext(CarritoContext): Accede al valor proveído por CarritoProvider
  // Solo necesitamos listaCompras para mostrar el contador
  const { listaCompras } = useContext(CarritoContext);

  // RENDER del Navbar
  return (
    // Fragmento <> </>: Permite retornar múltiples elementos sin un div extra
    <>
      {/* NAVBAR de Bootstrap */}
      {/* expand="lg": El menú se expande a pantalla completa en lg breakpoint */}
      {/* className="bg-body-tertiary": Aplica color de fondo terciario de Bootstrap */}
      <Navbar expand="lg" className="bg-body-tertiary">
        {/* CONTAINER: Envuelve el contenido con márgenes apropiados */}
        <Container>
          {/* BRAND/LOGO: Marca de la aplicación */}
          {/* as={Link}: Renderiza como componente Link de React Router */}
          {/* to="/": Navega a la ruta principal al hacer click */}
          {/* className="fs-2": Tamaño de fuente 2 (grande) */}
          <Navbar.Brand as={Link} to="/" className="fs-2">
            Carrito
          </Navbar.Brand>

          {/* TOGGLE BUTTON: Botón hamburguesa para menú colapsable en móviles */}
          {/* Aparece solo en pantallas pequeñas */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          {/* COLLAPSE: Contenido colapsable del navbar */}
          {/* id="basic-navbar-nav": Debe coincidir con aria-controls del Toggle */}
          <Navbar.Collapse id="basic-navbar-nav">
            {/* NAV: Contenedor de elementos de navegación */}
            {/* className="ms-auto": Margin start auto - empuja a la derecha */}
            <Nav className="ms-auto">
              {/* LINK a COMPRAS */}
              {/* as={NavLink}: Renderiza como NavLink (activo automáticamente) */}
              {/* to="/": Navega a ruta principal */}
              {/* end: Solo activo en ruta exacta "/" (no en sub-rutas) */}
              <Nav.Link as={NavLink} to="/" end>
                Compras
              </Nav.Link>

              {/* LINK al CARRITO con BADGE contador */}
              <Nav.Link as={NavLink} to="/carrito">
                🛒
                {/* BADGE con contador de items en carrito */}
                {/* {listaCompras.length}: Muestra la cantidad de items en el carrito */}
                <Badge bg="secondary">{listaCompras.length}</Badge>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
