import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";
import Login from "./Components/Pages/Login";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Root() {
  const [isLogged, setIsLogged] = useState(!!localStorage.getItem("logged"));

  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pentru login */}
        {!isLogged && (
          <Route path="/login" element={<Login setIsLogged={setIsLogged} />} />
        )}

        {/* Ruta principală a aplicației */}
        {isLogged && <Route path="/*" element={<App />} />}

        {/* Redirect automat în funcție de login */}
        <Route
          path="*"
          element={<Navigate to={isLogged ? "/" : "/login"} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
