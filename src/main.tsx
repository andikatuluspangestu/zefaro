import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import "@fortawesome/fontawesome-free/css/all.min.css";
import App from "./App";
import "./styles.css";
import { ThemeProvider } from "./theme";
import { TooltipProvider } from "./components/ui/tooltip";
import { Toaster } from "./components/ui/sonner";

// Development only: `npm run dev`, then open /?ui=kit to review every shared component. The
// condition is a build-time constant, so none of this is in the installer.
const Kit = import.meta.env.DEV
  ? React.lazy(() => import("./pages/dev/UiKit").then((m) => ({ default: m.UiKit })))
  : null;
const showKit = import.meta.env.DEV && new URLSearchParams(window.location.search).get("ui") === "kit";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    {showKit && Kit ? (
      <ThemeProvider>
        <TooltipProvider>
          <Suspense fallback={null}>
            <Kit />
          </Suspense>
          <Toaster position="bottom-right" />
        </TooltipProvider>
      </ThemeProvider>
    ) : (
      <App />
    )}
  </React.StrictMode>
);
