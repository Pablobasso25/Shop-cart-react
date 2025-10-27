import { useState } from "react";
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
