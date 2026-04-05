import React, { useState, useEffect } from "react";

export default function SwitchMode() {
  const [mode, setMode] = useState("claro");

  useEffect(() => {
    document.body.style.backgroundColor =
      mode === "claro" ? "#ffffff" : "#121212";

    document.body.style.color =
      mode === "claro" ? "#000000" : "#ffffff";
  }, [mode]);

  return (
    <div>
      <button
        onClick={() => {
          const newState = mode === "claro" ? "escuro" : "claro";
          setMode(newState);
        }}
      >
        {mode === "claro" ? "🌞 Claro" : "🌙 Escuro"}
      </button>
    </div>
  );
}