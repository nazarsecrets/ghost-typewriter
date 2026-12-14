import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Ghostwriter from "../ghostwriter";
import "./styles.css";

// Installable and writable offline in production builds only, so the dev server
// never serves a cached shell.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  addEventListener("load", () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL }).catch(() => { /* Writing never depends on it. */ });
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Ghostwriter />
  </StrictMode>
);
