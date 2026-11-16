import React from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "@/router";
import "@fontsource/press-start-2p";
import "@fontsource/pixelify-sans";
import "@/index.css";

const root = document.getElementById("root");
if (!root) throw new Error("No se encontró el contenedor principal de Snake Evolution.");
createRoot(root).render(<React.StrictMode><RouterProvider router={router} /></React.StrictMode>);
