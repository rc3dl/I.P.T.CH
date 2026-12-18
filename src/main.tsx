import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./styles/main.css";
import { RouteApp } from "./app/RouteApp";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouteApp />
  </StrictMode>
);
