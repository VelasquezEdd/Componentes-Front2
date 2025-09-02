import React from "react";
import "./ComponenteTres.css";

export default function ComponenteTres({ titulos }) {
  return (
    <div className="contenedor-tres">
      {titulos.map((titulo, index) => (
        <div key={index} className="componente-tres">
          <div className="arriba">COMPONENTE TRES</div>
          <div className="abajo">{titulo}</div>
        </div>
      ))}
    </div>
  );
}
