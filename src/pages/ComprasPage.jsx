import { useEffect, useState } from "react";
import { Card } from "../components/Card";

export const ComprasPage = () => {
  const [productos, setProductos] = useState([]);

  const fetchProductos = async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    console.log(data);

    setProductos(data);
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  return (
    <>
      <h2>Productos destacados</h2>
      <hr />
      {productos.map((producto) => (
        <Card
          imagen={producto.image}
          titulo={producto.title}
          descripcion={producto.description}
          precio={producto.price}
        ></Card>
      ))}
    </>
  );
};

/* import { useEffect, useState } from "react";
import { Card } from "../components/Card";

export const ComprasPage = () => {
  const [productos, setProductos] = useState([]);

  const fetchProductos = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=20");
      const data = await response.json();
      setProductos(data.products || data);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  return (
    <>
      <div className="container mt-4">
        <h1>Compras:</h1>
        <hr />
        <div className="row">
          {productos.map((producto) => (
            <Card
              key={producto.id}
              imagen={producto.image}
              titulo={producto.title}
              descripcion={producto.description}
              precio={producto.price}
            />
          ))}
        </div>
      </div>
    </>
  );
}; */
