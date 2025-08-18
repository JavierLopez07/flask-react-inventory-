import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ListaPiezas from './components/ListaPiezas';
import FormularioPieza from './components/FormularioPieza';
import EditarPieza from './components/EditarPieza';
import './App.css';

function App() {
  const [actualizar, setActualizar] = useState(false);

  const handleNuevaPieza = () => {
    setActualizar(!actualizar);
  };

  return (
    <Router>
      <div>
        <h1>Registro de piezas fuera de línea</h1>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <FormularioPieza modo="crear" onPiezaGuardada={handleNuevaPieza} />
                <ListaPiezas key={actualizar} />
              </>
            }
          />
          <Route path="/editar/:id" element={<EditarPieza />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
