/* import { createContext } from "react";

export const ProductosContext = createContext(); */

// IMPORTACIÓN de createContext desde React
// createContext es la función que CREA el mecanismo de Context
import { createContext } from "react";

// CREACIÓN y EXPORTACIÓN del Contexto de Productos
// ProductosContext es un OBJETO que contiene dos componentes:
// 1. ProductosContext.Provider - Para PROVEER el valor
// 2. ProductosContext.Consumer - Para CONSUMIR el valor (menos usado con hooks)

// ¿Qué contiene createContext()?
// {
//   Provider: Componente para proveer valores,
//   Consumer: Componente para consumir valores (patrón render props),
//   displayName: Para debugging en React DevTools
// }
export const ProductosContext = createContext();

// FLUJO del CONTEXTO:
// 1. Se CREA el contexto (esta línea)
// 2. Se PROVEE un valor usando <ProductosContext.Provider value={valor}>
// 3. Se CONSUME el valor usando useContext(ProductosContext) en cualquier componente hijo
