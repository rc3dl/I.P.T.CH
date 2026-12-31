import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./styles/main.css";
import { AuthProvider } from "./contexts/AuthContext";
import { RouteApp } from "./app/RouteApp";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <RouteApp />
    </AuthProvider>
  </StrictMode>
);
