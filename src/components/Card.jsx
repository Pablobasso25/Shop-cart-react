/* import { useState } from "react";
import "../styles/card.css";
export const Card = ({
  imagen,
  titulo,
  descripcion,
  precio,
  handleAgregar,
  handleQuitar,
  handleAumentar,
  handleDisminuir,
}) => {
  const [added, setadded] = useState(false);

  const clickAgregar = () => {
    handleAgregar();
    setadded(true);
  };

  const clickQuitar = () => {
    handleQuitar();
    setadded(false);
  };

  return (
    <div className="tarjeta">
      <img src={imagen} alt={titulo} className="tarjeta-imagen" />
      <div className="tarjeta-contenido">
        <h3 className="tarjeta-titulo">{titulo}</h3>
        <p className="tarjeta-descripcion">{descripcion}</p>
        <p className="tarjeta-precio">${precio}</p>

        {added ? (
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-danger" onClick={clickQuitar}>
              Quitar del carrito
            </button>
            {handleAumentar && handleDisminuir && (
              <div className="btn-group">
                <button className="btn btn-outline-primary" onClick={handleDisminuir}>
                  -
                </button>
                <button className="btn btn-outline-primary" onClick={handleAumentar}>
                  +
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={clickAgregar}
          >
            Agregar al carrito
          </button>
        )}
      </div>
    </div>
  );
};
 */

// IMPORTACIÓN de useState para manejar ESTADO LOCAL
// Este estado es LOCAL al componente, no global como los contextos
import { useState } from "react";

// IMPORTACIÓN de ESTILOS CSS
// Los estilos se aplican a las clases definidas en card.css
import "../styles/card.css";

// COMPONENTE CARD para mostrar productos
// Recibe PROPS (propiedades) del componente padre
export const Card = ({
  imagen, // URL de la imagen del producto
  titulo, // Título del producto
  descripcion, // Descripción del producto
  precio, // Precio del producto
  handleAgregar, // Función para agregar al carrito (viene del padre)
  handleQuitar, // Función para quitar del carrito (viene del padre)
  handleAumentar, // Función para aumentar cantidad (opcional)
  handleDisminuir, // Función para disminuir cantidad (opcional)
}) => {
  // ESTADO LOCAL: Controla si el producto está agregado al carrito
  // added: Valor actual del estado (boolean)
  // setadded: Función para actualizar el estado
  // useState(false): Inicialmente no está agregado (false)
  const [added, setadded] = useState(false);

  // FUNCIÓN para manejar CLICK en AGREGAR
  const clickAgregar = () => {
    // Ejecuta la función handleAgregar que viene del padre
    // Esta función probablemente usa el contexto del carrito
    handleAgregar();

    // Actualiza el estado LOCAL a true (mostrar botones de quitar)
    setadded(true);
  };

  // FUNCIÓN para manejar CLICK en QUITAR
  const clickQuitar = () => {
    // Ejecuta la función handleQuitar que viene del padre
    handleQuitar();

    // Actualiza el estado LOCAL a false (mostrar botón de agregar)
    setadded(false);
  };

  // RENDER de la tarjeta
  return (
    // Contenedor principal con clase CSS
    <div className="tarjeta">
      {/* IMAGEN del producto */}
      {/* src={imagen}: URL de la imagen pasada como prop */}
      {/* alt={titulo}: Texto alternativo para accesibilidad */}
      {/* className="tarjeta-imagen": Aplica estilos de la imagen */}
      <img src={imagen} alt={titulo} className="tarjeta-imagen" />

      {/* CONTENIDO de la tarjeta (lado derecho) */}
      <div className="tarjeta-contenido">
        {/* TÍTULO del producto */}
        <h3 className="tarjeta-titulo">{titulo}</h3>

        {/* DESCRIPCIÓN del producto */}
        <p className="tarjeta-descripcion">{descripcion}</p>

        {/* PRECIO del producto */}
        <p className="tarjeta-precio">${precio}</p>

        {/* RENDERIZADO CONDICIONAL basado en el estado "added" */}

        {/* SI el producto está AGREGADO (added = true) */}
        {added ? (
          // Contenedor flex para organizar botones horizontalmente
          <div className="d-flex gap-2">
            {/* BOTÓN QUITAR - Color rojo para acción destructiva */}
            <button
              type="button"
              className="btn btn-danger"
              onClick={clickQuitar} // Ejecuta clickQuitar al hacer click
            >
              Quitar del carrito
            </button>

            {/* BOTONES de CANTIDAD - Solo se muestran si las funciones existen */}
            {/* Esto permite reutilizar el componente en diferentes contextos */}
            {handleAumentar && handleDisminuir && (
              // Grupo de botones de Bootstrap
              <div className="btn-group">
                {/* BOTÓN DISMINUIR (-) */}
                <button
                  className="btn btn-outline-primary"
                  onClick={handleDisminuir} // Ejecuta función del padre directamente
                >
                  -
                </button>

                {/* BOTÓN AUMENTAR (+) */}
                <button
                  className="btn btn-outline-primary"
                  onClick={handleAumentar} // Ejecuta función del padre directamente
                >
                  +
                </button>
              </div>
            )}
          </div>
        ) : (
          /* SI el producto NO está agregado (added = false) */

          // BOTÓN AGREGAR - Color azul primario
          <button
            type="button"
            className="btn btn-primary"
            onClick={clickAgregar} // Ejecuta clickAgregar al hacer click
          >
            Agregar al carrito
          </button>
        )}
      </div>
    </div>
  );
};
