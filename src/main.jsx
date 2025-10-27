/* import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { CarritoApp } from "./CarritoApp";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <CarritoApp />
    </StrictMode>
  </BrowserRouter>
);
 */

// IMPORTACIÓN de StrictMode desde React
// StrictMode es una herramienta de DESARROLLO que:
// - Detecta prácticas inseguras
// - Advierte sobre uso de APIs obsoletas
// - Ayuda a identificar efectos secundarios
import { StrictMode } from "react";

// IMPORTACIÓN de createRoot desde React DOM
// createRoot es la NUEVA API de React 18+ que:
// - Reemplaza a ReactDOM.render()
// - Habilita características concurrentes
// - Permite renderizado no bloqueante
import { createRoot } from "react-dom/client";

// IMPORTACIÓN de ESTILOS de Bootstrap
// Esta línea NO retorna un valor, pero APPLICA los estilos globalmente
// Bootstrap proporciona:
// - Sistema de grid responsive
// - Componentes pre-estilizados
// - Utilidades de espaciado y tipografía
import "bootstrap/dist/css/bootstrap.min.css";

// IMPORTACIÓN del COMPONENTE PRINCIPAL de la aplicación
// CarritoApp es el componente raíz que contiene toda la estructura
import { CarritoApp } from "./CarritoApp";

// IMPORTACIÓN de BrowserRouter desde React Router
// BrowserRouter es el componente que HABILITA el routing en la aplicación
// Utiliza la History API del navegador para manejar URLs
import { BrowserRouter } from "react-router-dom";

// CREACIÓN del ROOT y RENDERIZADO de la aplicación
// document.getElementById("root"): Encuentra el div del index.html
// createRoot(): Crea un contenedor raíz para React
// .render(): Renderiza la aplicación dentro del contenedor
createRoot(document.getElementById("root")).render(
  // BROWSERROUTER debe envolver TODA la aplicación que necesite routing
  // Proporciona el contexto de routing a todos los componentes hijos
  <BrowserRouter>
    {/* STRICTMODE envuelve la aplicación en modo estricto
        Solo se ejecuta en desarrollo, no en producción
        Funciones:
        - Re-renderiza componentes para detectar efectos secundarios
        - Verifica uso de APIs obsoletas
        - Valida hooks personalizados */}
    <StrictMode>
      {/* CARRITOAPP es el COMPONENTE RAIZ de nuestra aplicación
          Contiene toda la estructura, providers y rutas */}
      <CarritoApp />
    </StrictMode>
  </BrowserRouter>
);
