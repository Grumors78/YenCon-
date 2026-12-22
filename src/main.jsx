import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./pages/pages.css";
import "./pages/extras.css";
import "./pages/dashboard.css";
import "./pages/design.css";
import "./yencon-reference.css"; // Mobile reference styles preserved intact.
import "./desktop.css"; // Figma-aligned collapsible sidebar desktop UI (>= 960px).
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
