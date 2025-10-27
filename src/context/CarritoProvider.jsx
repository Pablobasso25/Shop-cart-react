/* import { useReducer } from "react";
import { CarritoContext } from "./CarritoContext";

const initialState = [];

export const CarritoProvider = ({ children }) => {
  const comprasReducer = (state = initialState, action = {}) => {
    switch (action.type) {
      case "[CARRITO] Agregar Compra":
        return [...state, action.payload];
      case "[CARRITO] Aumentar Cantidad Compra":
        return state.map((item) => {
          const cant = item.cantidad + 1;
          if (item.id === action.payload) return { ...item, cantidad: cant };
          return item;
        });
      case "[CARRITO] Disminuir Cantidad Compra":
        return state.map((item) => {
          const cant = item.cantidad - 1;
          if (item.id === action.payload && item.cantidad > 1)
            return { ...item, cantidad: cant };
          return item;
        });
        break;
      case "[CARRITO] Eliminar Compra":
        return state.filter((compra) => compra.id !== action.payload);
      default:
        return state;
    }
  };

  const [listaCompras, dispatch] = useReducer(comprasReducer, initialState);

  const agregarCompra = (compra) => {
    compra.cantidad = 1;
    const action = {
      type: "[CARRITO] Agregar Compra",
      payload: compra,
    };
    dispatch(action);
  };
  const aumentarCantidad = (id) => {
    const action = {
      type: "[CARRITO] Aumentar Cantidad Compra",
      payload: id,
    };
    dispatch(action);
  };
  const disminuirCantidad = (id) => {
    const action = {
      type: "[CARRITO] Disminuir Cantidad Compra",
      payload: id,
    };
    dispatch(action);
  };
  const eliminarCompra = (id) => {
    const action = {
      type: "[CARRITO] Eliminar Compra",
      payload: id,
    };
    dispatch(action);
  };

  return (
    <CarritoContext.Provider
      value={{
        listaCompras,
        agregarCompra,
        aumentarCantidad,
        disminuirCantidad,
        eliminarCompra,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};
 */

// IMPORTACIÓN de useReducer desde React
// useReducer es una alternativa a useState para estado COMPLEJO
// Ideal cuando:
// - La lógica de actualización es compleja
// - El siguiente estado depende del anterior
// - Hay múltiples sub-valores en el estado
import { useReducer } from "react";

// IMPORTACIÓN del Contexto del Carrito
import { CarritoContext } from "./CarritoContext";

// ESTADO INICIAL del carrito
// Es un array VACÍO porque inicialmente no hay productos en el carrito
const initialState = [];

// COMPONENTE PROVIDER del Carrito
// Maneja toda la LÓGICA DE NEGOCIO del carrito de compras
export const CarritoProvider = ({ children }) => {
  // REDUCER FUNCTION - El CORAZÓN de la lógica de estado
  // Un reducer es una función PURA que:
  // - Toma el estado actual y una acción
  // - Retorna el NUEVO estado basado en la acción
  // - NO debe tener efectos secundarios
  // - NO debe mutar el estado directamente

  // Parámetros:
  // state: Estado actual (valor antes de la actualización)
  // action: Objeto que describe QUÉ pasó { type, payload }
  const comprasReducer = (state = initialState, action = {}) => {
    // SWITCH statement: Determina QUÉ hacer basado en el tipo de acción
    // action.type: String que identifica el tipo de acción
    switch (action.type) {
      // CASO: Agregar nueva compra al carrito
      case "[CARRITO] Agregar Compra":
        // Retorna NUEVO array con todos los items anteriores + el nuevo
        // [...state]: Spread operator - copia todos los elementos del array actual
        // action.payload: El nuevo producto a agregar
        return [...state, action.payload];

      // CASO: Aumentar cantidad de una compra existente
      case "[CARRITO] Aumentar Cantidad Compra":
        // state.map(): Crea un NUEVO array transformando cada elemento
        return state.map((item) => {
          // Calcula nueva cantidad: actual + 1
          const cant = item.cantidad + 1;

          // Si el ID del item coincide con el ID en el payload
          if (item.id === action.payload)
            // Retorna NUEVO objeto con la cantidad actualizada
            // { ...item, cantidad: cant }: Copia todas las propiedades y actualiza cantidad
            return { ...item, cantidad: cant };

          // Si no es el item que buscamos, lo retorna sin cambios
          return item;
        });

      // CASO: Disminuir cantidad de una compra existente
      case "[CARRITO] Disminuir Cantidad Compra":
        return state.map((item) => {
          // Calcula nueva cantidad: actual - 1
          const cant = item.cantidad - 1;

          // Solo disminuye si:
          // 1. Es el item correcto (mismo ID)
          // 2. La cantidad actual es mayor que 1 (no puede ser 0 o negativo)
          if (item.id === action.payload && item.cantidad > 1)
            return { ...item, cantidad: cant };

          return item;
        });
      // break; // Este break no es necesario porque return ya sale de la función

      // CASO: Eliminar compra completamente del carrito
      case "[CARRITO] Eliminar Compra":
        // state.filter(): Crea NUEVO array con solo los elementos que cumplan la condición
        // Filtra todos los items cuyo ID sea DIFERENTE al ID en el payload
        return state.filter((compra) => compra.id !== action.payload);

      // CASO POR DEFECTO: Si la acción no coincide con ningún case
      default:
        // Retorna el estado actual SIN CAMBIOS
        return state;
    }
  };

  // HOOK useReducer - Manejo de estado complejo
  // useReducer(reducer, initialState):
  // - reducer: Función que maneja las actualizaciones
  // - initialState: Valor inicial del estado

  // Retorna array con:
  // listaCompras: Estado actual (lo que retorna el reducer)
  // dispatch: Función para enviar acciones al reducer
  const [listaCompras, dispatch] = useReducer(comprasReducer, initialState);

  // FUNCIÓN para AGREGAR compra - ACTION CREATOR
  // Action Creator: Función que crea y dispatcha acciones
  const agregarCompra = (compra) => {
    // Inicializa la propiedad cantidad en 1
    // Esto asegura que todos los productos tengan cantidad al agregarse
    compra.cantidad = 1;

    // CREACIÓN del objeto ACCIÓN
    // type: Identificador único de la acción (string)
    // payload: Datos necesarios para procesar la acción
    const action = {
      type: "[CARRITO] Agregar Compra",
      payload: compra, // El producto completo con cantidad
    };

    // DISPATCH de la acción
    // dispatch(): Envía la acción al reducer para actualizar el estado
    dispatch(action);
  };

  // FUNCIÓN para AUMENTAR cantidad
  const aumentarCantidad = (id) => {
    const action = {
      type: "[CARRITO] Aumentar Cantidad Compra",
      payload: id, // Solo necesita el ID del producto
    };
    dispatch(action);
  };

  // FUNCIÓN para DISMINUIR cantidad
  const disminuirCantidad = (id) => {
    const action = {
      type: "[CARRITO] Disminuir Cantidad Compra",
      payload: id,
    };
    dispatch(action);
  };

  // FUNCIÓN para ELIMINAR compra
  const eliminarCompra = (id) => {
    const action = {
      type: "[CARRITO] Eliminar Compra",
      payload: id,
    };
    dispatch(action);
  };

  // RENDER del Provider del Carrito
  return (
    // CarritoContext.Provider: Provee el estado y funciones del carrito
    <CarritoContext.Provider
      // value: Objeto con todo lo que queremos compartir
      value={{
        listaCompras, // Estado actual del carrito
        agregarCompra, // Función para agregar productos
        aumentarCantidad, // Función para aumentar cantidad
        disminuirCantidad, // Función para disminuir cantidad
        eliminarCompra, // Función para eliminar productos
      }}
    >
      {/* Renderiza todos los componentes hijos */}
      {children}
    </CarritoContext.Provider>
  );
};
