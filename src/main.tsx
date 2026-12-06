import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import App from "./App";
import "./styles.css";

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
const root = document.getElementById("root")!;
// Enquiry query parameters personalize the form beyond its static, query-free HTML.
if (root.hasChildNodes() && location.pathname.replace(/\/$/, "") !== "/enquire")
  ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
