import { useState } from "react";
import Products from "./pages/Products";
import Sales from "./pages/Sales";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [page, setPage] = useState("products");

  return (
    <div style={{ minHeight: "100vh", background: "#111", color: "#fff" }}>
      <div style={{ paddingBottom: 80 }}>
        {page === "products" && <Products />}
        {page === "sales" && <Sales />}
        {page === "dashboard" && <Dashboard />}
      </div>

      {/* Pastki menyu */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
          background: "#000",
          borderTop: "1px solid #333",
        }}
      >
        <button style={btn} onClick={() => setPage("products")}>
          📦 Ombor
        </button>
        <button style={btn} onClick={() => setPage("sales")}>
          💰 Sotuv
        </button>
        <button style={btn} onClick={() => setPage("dashboard")}>
          📊 Hisobot
        </button>
      </div>
    </div>
  );
}

const btn = {
  flex: 1,
  padding: 15,
  background: "transparent",
  color: "white",
  border: "none",
  fontSize: 16,
};
