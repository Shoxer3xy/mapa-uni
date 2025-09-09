import React, { useEffect, useRef, useState } from "react";
import { ReactComponent as Croquis } from "./croquis.svg";
import { UncontrolledReactSVGPanZoom } from "react-svg-pan-zoom";

export default function App() {
  const containerRef = useRef(null);
  const timeoutRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    // obtener referencias a los elementos SVG por id
    const rect1 = document.getElementById("rect1");
    const rect2 = document.getElementById("rect2");

    // función para ocultar tooltip y limpiar timeout
    const hideTooltip = () => {
      setTooltip(null);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    // handlers con nombre para poder removerlos luego
    const handleRect1Click = (e) => {
      e.stopPropagation(); // evita que el click burbujee al document
      if (!containerRef.current) return;

      // limpiar timeout anterior si existe
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      const box = e.currentTarget.getBoundingClientRect();
      const containerBox = containerRef.current.getBoundingClientRect();

      // posición relativa al contenedor (para estilo absolute)
      const x = box.left - containerBox.left + box.width / 2;
      const y = box.top - containerBox.top;

      setTooltip({
        text: "Ingeniería Industrial",
        x,
        y,
      });

      // desaparecer en 3 segundos
      timeoutRef.current = setTimeout(hideTooltip, 3000);
    };

    const handleRect2Click = (e) => {
      e.stopPropagation();
      if (!containerRef.current) return;

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      const box = e.currentTarget.getBoundingClientRect();
      const containerBox = containerRef.current.getBoundingClientRect();
      const x = box.left - containerBox.left + box.width / 2;
      const y = box.top - containerBox.top;

      setTooltip({
        text: "Pabellón Gutiérrez",
        x,
        y,
      });

      timeoutRef.current = setTimeout(hideTooltip, 3000);
    };

    // clic fuera: cerrar tooltip
    const handleDocumentClick = () => {
      hideTooltip();
    };

    // añadir listeners solo si existen los elementos
    if (rect1) {
      rect1.style.cursor = "pointer";
      rect1.addEventListener("click", handleRect1Click);
    }
    if (rect2) {
      rect2.style.cursor = "pointer";
      rect2.addEventListener("click", handleRect2Click);
    }
    document.addEventListener("click", handleDocumentClick);

    // cleanup: remover listeners y timeouts
    return () => {
      if (rect1) rect1.removeEventListener("click", handleRect1Click);
      if (rect2) rect2.removeEventListener("click", handleRect2Click);
      document.removeEventListener("click", handleDocumentClick);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []); // se ejecuta una vez después del montaje

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "95vh", position: "relative", overflow: "hidden" }}
    >
      <h1 style={{ margin: 12 }}>Mapa Interactivo con Zoom</h1>

      <div style={{ width: "100%", height: "80vh", border: "1px solid #e6e6e6" }}>
        <UncontrolledReactSVGPanZoom
          width={1000}
          height={600}
          background="#f5f5f5"
          tool="auto"
          detectAutoPan={false}
        >
          <svg width={1000} height={600}>
            <Croquis />
          </svg>
        </UncontrolledReactSVGPanZoom>
      </div>

      {/* Tooltip flotante estilo moderno (aparece sobre el mapa) */}
      {tooltip && (
        <div
          onClick={(e) => e.stopPropagation()} // evita que el clic en el tooltip cierre todo
          style={{
            position: "absolute",
            top: tooltip.y - 48, // separación arriba del rectángulo
            left: tooltip.x - 80, // centrar el tooltip
            width: 160,
            background: "white",
            padding: "8px 12px",
            borderRadius: 10,
            boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
            border: "1px solid rgba(0,0,0,0.06)",
            fontSize: 13,
            pointerEvents: "auto",
            zIndex: 9999,
            textAlign: "center",
          }}
        >
          <div style={{ fontWeight: 700, marginBottom: 4 }}>{tooltip.text}</div>
          <div style={{ fontSize: 12, color: "#555" }}>Decano / Encargado • Tel: 123-456</div>
        </div>
      )}
    </div>
  );
}
