/* import { createContext } from "react";

export const CarritoContext = createContext(); */

// IMPORTACIÓN de createContext
import { createContext } from "react";

// CREACIÓN y EXPORTACIÓN del Contexto del Carrito
// Este contexto será usado para:
// 1. Acceder a la lista de compras actual
// 2. Ejecutar funciones para modificar el carrito
// 3. Mantener sincronizados todos los componentes que muestren info del carrito
export const CarritoContext = createContext();

// ESTRUCTURA del objeto contexto:
// {
//   Provider: Componente React,
//   Consumer: Componente React,
//   displayName: "CarritoContext" (en DevTools)
// }
