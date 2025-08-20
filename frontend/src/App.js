import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import ListaPiezas from "./components/ListaPiezas";
import FormularioPieza from "./components/FormularioPieza";
import EditarPieza from "./components/EditarPieza";
import Login from "./components/Login";
import Registro from "./components/Registro";

import "./App.css";

function App() {
  const [actualizar, setActualizar] = useState(false);
  const [logueado, setLogueado] = useState(false);

  useEffect(() => {
    const usuario = localStorage.getItem("usuario");
    if (usuario) setLogueado(true);
  }, []);

  const handleNuevaPieza = () => {
    setActualizar(!actualizar);
  };

  const rol = localStorage.getItem("rol");

  return (
    <Router>
      <div>
        <h1>Registro de piezas fuera de línea</h1>

        {logueado && (
          <div className="usuario-info">
            <p>
              Bienvenido, {localStorage.getItem("usuario")} ({rol})
            </p>
            <button
              className="boton-logout"
              onClick={() => {
                localStorage.removeItem("usuario");
                localStorage.removeItem("rol");
                setLogueado(false);
              }}
            >
              Cerrar sesión
            </button>
          </div>
        )}

        <Routes>
          <Route
            path="/login"
            element={<Login onLogin={() => setLogueado(true)} />}
          />
          <Route path="/register" element={<Registro />} />

          <Route
            path="/"
            element={
              logueado ? (
                <>
                  <FormularioPieza
                    modo="crear"
                    onPiezaGuardada={handleNuevaPieza}
                  />
                  <ListaPiezas key={actualizar} rol={rol} />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/editar/:id"
            element={logueado ? <EditarPieza /> : <Navigate to="/login" />}
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
