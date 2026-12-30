// import { StrictMode } from "react";
import React from "react";
// import { createRoot } from "react-dom/client";
import ReactDOM from "react-dom/client";
// import React from "react";
// import ReactDom from "react-dom/client";

import "bootstrap-icons/font/bootstrap-icons.css";
import App from "./App.jsx";
import "@flaticon/flaticon-uicons/css/all/all.css";

import "./dist/css/main.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  // createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
