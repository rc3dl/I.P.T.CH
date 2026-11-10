import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";

function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#111] text-[#eee2c0]">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Página no encontrada</h1>
        <a className="mt-4 inline-block underline" href="/">Volver al juego</a>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
