import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./pages/pages.css";
import "./pages/extras.css";
import "./pages/dashboard.css";
import "./pages/design.css";
import "./yencon-reference.css"; // Last so the updated UI design sheets always take precedence.
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
