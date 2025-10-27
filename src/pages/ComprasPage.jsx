/* import { useContext } from "react";
import { Card } from "../components/Card";
import { ProductosContext } from "../context/ProductosContext";
import { CarritoContext } from "../context/CarritoContext";

export const ComprasPage = () => {
  const { productos } = useContext(ProductosContext);

  const { agregarCompra, eliminarCompra } = useContext(CarritoContext);

  const handleAgregar = (compra) => {
    agregarCompra(compra);
  };
  const handleQuitar = (id) => {
    eliminarCompra(id);
  };
  return (
    <>
      <h2>Productos destacados</h2>
      <hr />
      {productos.map((producto) => (
        <Card
          key={producto.id}
          imagen={producto.image}
          titulo={producto.title}
          descripcion={producto.description}
          precio={producto.price}
          handleAgregar={() => handleAgregar(producto)}
          handleQuitar={() => handleQuitar(producto.id)}
        ></Card>
      ))}
    </>
  );
}; */

// IMPORTACIÓN de useContext para CONSUMIR contextos
// useContext permite acceder a los valores de los contextos globales
import { useContext } from "react";

// IMPORTACIÓN del COMPONENTE Card para mostrar productos individuales
// Card es el componente presentacional que renderiza cada producto
import { Card } from "../components/Card";

// IMPORTACIÓN de los CONTEXTOS globales
// ProductosContext: Proporciona la lista de productos desde la API
// CarritoContext: Proporciona funciones para manipular el carrito
import { ProductosContext } from "../context/ProductosContext";
import { CarritoContext } from "../context/CarritoContext";

// COMPONENTE ComprasPage - PÁGINA PRINCIPAL de productos
// Esta es la página que muestra todos los productos disponibles para comprar
export const ComprasPage = () => {
  // CONSUMO del Contexto de Productos
  // productos: Array con todos los productos obtenidos de la API
  // Viene del ProductosProvider que hizo fetch a FakeStore API
  const { productos } = useContext(ProductosContext);

  // CONSUMO del Contexto del Carrito
  // agregarCompra: Función para agregar productos al carrito
  // eliminarCompra: Función para quitar productos del carrito
  const { agregarCompra, eliminarCompra } = useContext(CarritoContext);

  // FUNCIÓN MANEJADORA para AGREGAR productos al carrito
  // Recibe un objeto 'compra' que representa el producto completo
  const handleAgregar = (compra) => {
    // Llama a la función agregarCompra del contexto del carrito
    // Esta función dispatcha una acción al reducer del CarritoProvider
    agregarCompra(compra);
  };

  // FUNCIÓN MANEJADORA para QUITAR productos del carrito
  // Recibe el 'id' del producto a eliminar
  const handleQuitar = (id) => {
    // Llama a la función eliminarCompra del contexto del carrito
    // Esta función dispatcha una acción al reducer del CarritoProvider
    eliminarCompra(id);
  };

  // RENDER de la página de compras
  return (
    // FRAGMENT: Permite retornar múltiples elementos sin un div contenedor
    <>
      {/* TÍTULO de la página */}
      <h2>Productos destacados</h2>

      {/* LÍNEA DIVISORIA horizontal */}
      <hr />

      {/* MAPEO de productos: Convierte array de productos en componentes Card */}
      {productos.map((producto) => (
        // COMPONENTE Card para cada producto
        // key={producto.id}: Identificador único REQUERIDO por React para listas
        <Card
          key={producto.id} // ID único para optimización de React
          imagen={producto.image} // URL de la imagen del producto
          titulo={producto.title} // Título del producto
          descripcion={producto.description} // Descripción detallada
          precio={producto.price} // Precio del producto
          // FUNCIÓN para AGREGAR - Se pasa como callback con el producto bindeado
          // () => handleAgregar(producto): Crea una función específica para este producto
          // Esto evita que se ejecute inmediatamente y espera el click del usuario
          handleAgregar={() => handleAgregar(producto)}
          // FUNCIÓN para QUITAR - Se pasa como callback con el ID bindeado
          // () => handleQuitar(producto.id): Crea función específica para este ID
          handleQuitar={() => handleQuitar(producto.id)}
        ></Card>
      ))}
    </>
  );
};
