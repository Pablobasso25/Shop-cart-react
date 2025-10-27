/* import { useEffect, useState } from "react";
import { ProductosContext } from "./ProductosContext";

export const ProductosProvider = ({ children }) => {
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
    <ProductosContext.Provider value={{ productos }}>
      {children}
    </ProductosContext.Provider>
  );
};
 */

// IMPORTACIÓN de HOOKS de React
// useEffect: Para efectos secundarios (llamadas API, suscripciones)
// useState: Para manejar estado local del componente
import { useEffect, useState } from "react";

// IMPORTACIÓN del CONTEXTO de Productos
// ProductosContext es el "canal" que usaremos para compartir datos
import { ProductosContext } from "./ProductosContext";

// COMPONENTE PROVIDER de Productos
// Este componente:
// 1. Maneja el estado GLOBAL de los productos
// 2. Hace la petición a la API al montarse
// 3. Provee los datos a todos los componentes hijos
export const ProductosProvider = ({ children }) => {
  // HOOK de ESTADO para productos
  // productos: Valor actual del estado (array vacío inicial)
  // setProductos: Función para ACTUALIZAR el estado
  // useState([]): Inicializa el estado con array vacío
  const [productos, setProductos] = useState([]);

  // FUNCIÓN ASÍNCRONA para obtener productos de la API
  // async: Permite usar await dentro de la función
  const fetchProductos = async () => {
    // await: Espera a que la petición fetch se complete
    // fetch(): Función nativa del navegador para hacer peticiones HTTP
    // "https://fakestoreapi.com/products": API fake para testing
    const response = await fetch("https://fakestoreapi.com/products");
    
    // await: Espera a que la respuesta se convierta a JSON
    // response.json(): Convierte el stream de respuesta a objeto JavaScript
    const data = await response.json();
    
    // CONSOLE.LOG para DEBUGGING - muestra los datos en consola del navegador
    console.log(data);

    // ACTUALIZACIÓN del ESTADO
    // setProductos(data): Reemplaza el estado anterior con los nuevos datos
    // Esto provoca un RE-RENDER de todos los componentes que usen este contexto
    setProductos(data);
  };

  // HOOK useEffect para EFECTOS SECUNDARIOS
  // Se ejecuta después de que el componente se monta en el DOM
  useEffect(() => {
    // LLAMADA a la función que obtiene los productos
    fetchProductos();
    
  }, []); // ARRAY de DEPENDENCIAS VACÍO
  // [] significa: "solo ejecutar una vez, cuando el componente se monte"
  // Si tuviera dependencias, se ejecutaría cuando esas dependencias cambien

  // RENDER del PROVIDER
  return (
    // ProductosContext.Provider: Componente que PROVEE el valor del contexto
    // value={{ productos }}: Objeto que contiene los datos a compartir
    // Cualquier componente hijo puede acceder a estos datos usando useContext
    <ProductosContext.Provider value={{ productos }}>
      {/* children: Representa TODOS los componentes hijos que envuelve este Provider
          En nuestro caso: Todo lo que está dentro de <ProductosProvider> en CarritoApp */}
      {children}
    </ProductosContext.Provider>
  );
};