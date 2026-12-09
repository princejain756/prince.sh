import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./index.css";
import { App } from "./App";

const rootEl = document.getElementById("root")!;
const initialPath = rootEl.getAttribute("data-prerender-path") || undefined;

if (rootEl.children.length > 0 && initialPath) {
  hydrateRoot(
    rootEl,
    <StrictMode>
      <App initialPathname={initialPath} />
    </StrictMode>
  );
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
