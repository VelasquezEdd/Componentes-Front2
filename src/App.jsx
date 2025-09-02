import React from "react";
import "./App.css";
import ComponenteUno from "./assets/components/componenteUno";
import ComponenteDos from "./assets/components/componenteDos";
import ComponenteTres from "./assets/components/componenteTres";

export default function App() {
  const titulos = ["TÍTULO 1", "TÍTULO 2", "TÍTULO 3", "TÍTULO 4"];

  return (
    <main className="app-container">
      <ComponenteUno />
      <ComponenteTres titulos={titulos} />
      <ComponenteDos />
    </main>
  );
}
