/* import { Table } from "react-bootstrap";

export const CarritoPage = () => {
  return (
    <>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Mark</td>
            <td>Otto</td>
            <td>@mdo</td>
          </tr>
        </tbody>
      </Table>
      <div className="d-flex justify-content-end ">
        <button className="btn btn-primary">Comprar</button>
      </div>
    </>
  );
};
 */
/* 
import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";

export const CarritoPage = () => {
  const { listaCompras, aumentarCantidad, disminuirCantidad, eliminarCompra } =
    useContext(CarritoContext);

  const calcularTotal = () => {
    return listaCompras
      .reduce((total, item) => total + item.price * item.cantidad, 0)
      .toFixed(2);
  };

  const handleImpresion = () => {
    print();
  };

  return (
    <>
      <table class="table">
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Precio</th>
            <th scope="col">Cantidad</th>
            <th scope="col">Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {listaCompras.map((item) => (
            <tr key={item.id}>
              <th>{item.title}</th>
              <td>{item.price}</td>
              <td>
                <button
                  className="btn btn-ouline-primary"
                  onClick={() => disminuirCantidad(item.id)}
                >
                  -
                </button>
                <button className="btn btn-primary">{item.cantidad}</button>
                <button
                  className="btn btn-ouline-primary"
                  onClick={() => aumentarCantidad(item.id)}
                >
                  +
                </button>
              </td>
              <td>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => eliminarCompra(item.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}

          <th>
            <b>TOTAL: </b>
          </th>
          <td></td>
          <td></td>
          <td>${calcularTotal()}</td>
        </tbody>
      </table>

      <div className="d-grid gap-2">
        <button
          className="btn btn-primary"
          onClick={handleImpresion}
          disabled={listaCompras < 1}
        >
          COMPRAR
        </button>
      </div>
    </>
  );
};
 */

// IMPORTACIÓN de useContext para acceder a los contextos
import { useContext } from "react";

// IMPORTACIÓN del Contexto del Carrito
// Este contexto proporciona el estado actual del carrito y funciones para modificarlo
import { CarritoContext } from "../context/CarritoContext";

// COMPONENTE CarritoPage - PÁGINA del CARRITO de COMPRAS
// Muestra todos los productos agregados al carrito y permite gestionarlos
export const CarritoPage = () => {
  // CONSUMO COMPLETO del Contexto del Carrito
  // listaCompras: Array con todos los productos en el carrito + sus cantidades
  // aumentarCantidad: Función para incrementar cantidad de un producto
  // disminuirCantidad: Función para decrementar cantidad de un producto
  // eliminarCompra: Función para remover completamente un producto del carrito
  const { listaCompras, aumentarCantidad, disminuirCantidad, eliminarCompra } =
    useContext(CarritoContext);

  // FUNCIÓN para CALCULAR el TOTAL de la compra
  // Usa el método reduce() para sumar el precio de todos los items considerando cantidad
  const calcularTotal = () => {
    return (
      listaCompras
        // REDUCE: Método de arrays que acumula valores
        // total: Acumulador (empieza en 0)
        // item: Cada elemento del array listaCompras
        .reduce((total, item) => total + item.price * item.cantidad, 0)
        // toFixed(2): Convierte el número a string con 2 decimales
        // Ejemplo: 123.456 → "123.46"
        .toFixed(2)
    );
  };

  // FUNCIÓN para MANEJAR la IMPRESIÓN del carrito
  // Simula el proceso de "COMPRAR" imprimiendo la página
  const handleImpresion = () => {
    // print(): Función nativa del navegador que abre el diálogo de impresión
    // Imprimirá el contenido actual de la página (la tabla del carrito)
    print();
  };

  // RENDER de la página del carrito
  return (
    // FRAGMENT para retornar múltiples elementos
    <>
      {/* TABLA de Bootstrap para mostrar los productos del carrito */}
      {/* class="table": Aplica estilos básicos de tabla de Bootstrap */}
      <table class="table">
        {/* CABECERA de la tabla */}
        <thead>
          {/* FILA de encabezados */}
          <tr>
            {/* th: Table Header - Celda de encabezado */}
            <th scope="col">Nombre</th> {/* Columna del nombre del producto */}
            <th scope="col">Precio</th> {/* Columna del precio unitario */}
            <th scope="col">Cantidad</th>{" "}
            {/* Columna para controlar cantidad */}
            <th scope="col">Eliminar</th>{" "}
            {/* Columna para eliminar productos */}
          </tr>
        </thead>

        {/* CUERPO de la tabla */}
        <tbody>
          {/* MAPEO de listaCompras: Convierte cada item en una fila de tabla */}
          {listaCompras.map((item) => (
            // FILA por cada producto en el carrito
            // key={item.id}: Identificador único REQUERIDO para listas en React
            <tr key={item.id}>
              {/* CELDA del NOMBRE del producto */}
              <th>{item.title}</th> {/* th en tbody para enfatizar el nombre */}
              {/* CELDA del PRECIO */}
              <td>{item.price}</td> {/* Muestra el precio unitario */}
              {/* CELDA de CANTIDAD con CONTROLES */}
              <td>
                {/* BOTÓN DISMINUIR (-) */}
                {/* className="btn btn-ouline-primary": Posible typo, debería ser "btn-outline-primary" */}
                <button
                  className="btn btn-ouline-primary"
                  // onClick: Disminuye la cantidad al hacer click
                  // () => disminuirCantidad(item.id): Callback con el ID bindeado
                  onClick={() => disminuirCantidad(item.id)}
                >
                  - {/* Símbolo de disminuir */}
                </button>

                {/* BOTÓN que muestra la CANTIDAD ACTUAL (no clickeable) */}
                <button className="btn btn-primary">
                  {item.cantidad}{" "}
                  {/* Muestra la cantidad actual del producto */}
                </button>

                {/* BOTÓN AUMENTAR (+) */}
                <button
                  className="btn btn-ouline-primary"
                  // onClick: Aumenta la cantidad al hacer click
                  onClick={() => aumentarCantidad(item.id)}
                >
                  + {/* Símbolo de aumentar */}
                </button>
              </td>
              {/* CELDA de ELIMINAR */}
              <td>
                {/* BOTÓN ELIMINAR - Color rojo para acción destructiva */}
                <button
                  type="button"
                  className="btn btn-danger"
                  // onClick: Elimina completamente el producto del carrito
                  onClick={() => eliminarCompra(item.id)}
                >
                  Eliminar {/* Texto del botón */}
                </button>
              </td>
            </tr>
          ))}

          {/* FILA del TOTAL - Fuera del map, se muestra una sola vez */}
          <tr>
            {/* CELDA con etiqueta "TOTAL" */}
            <th>
              <b>TOTAL: </b> {/* Texto en negrita */}
            </th>
            {/* CELDAS VACÍAS para alineación */}
            <td></td> {/* Espacio donde iría el precio */}
            <td></td> {/* Espacio donde iría la cantidad */}
            {/* CELDA con el TOTAL calculado */}
            <td>${calcularTotal()}</td> {/* Muestra el total formateado */}
          </tr>
        </tbody>
      </table>

      {/* CONTENEDOR para BOTÓN de COMPRA con sistema de grid de Bootstrap */}
      {/* className="d-grid gap-2": 
          d-grid: Display grid 
          gap-2: Espacio entre elementos de 0.5rem */}
      <div className="d-grid gap-2">
        {/* BOTÓN de COMPRAR */}
        <button
          className="btn btn-primary" // Estilo primario de Bootstrap
          onClick={handleImpresion} // Ejecuta handleImpresion al clickear
          // disabled: Deshabilita el botón si no hay productos en el carrito
          // listaCompras < 1: Posible error, debería ser listaCompras.length < 1
          // Actualmente compara un array con un número, siempre será false
          disabled={listaCompras < 1}
        >
          COMPRAR {/* Texto del botón */}
        </button>
      </div>
    </>
  );
};
