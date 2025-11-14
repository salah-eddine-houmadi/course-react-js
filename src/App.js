import React, { useContext } from "react";
import ThemeProvider, { ThemeContext } from "./ThemeContext";
import Home from "./components/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import Maths from "./components/Calback";
import UseMemoExample from "./components/UseMemo";
import Counter from "./components/useReducer";

function AppContent() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      className={
        darkMode ? "bg-dark text-white min-vh-100" : "bg-light min-vh-100"
      }
    >
      <div className="container py-5">
        <button className="btn btn-secondary mb-4" onClick={toggleTheme}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <Home />
        <Maths />
        <UseMemoExample />
        <Counter />
      
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
