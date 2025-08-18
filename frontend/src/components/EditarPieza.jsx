import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FormularioPieza from "./FormularioPieza";
import axios from "axios";

const EditarPieza = () => {
  const { id } = useParams();
  const [pieza, setPieza] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/piezas/${id}`)
      .then((response) => {
        setPieza(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al obtener la pieza:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Cargando datos...</p>;
  if (!pieza) return <p>No se encontró la pieza.</p>;

  return (
    <div>
      <h2>Editar Pieza</h2>
      <FormularioPieza pieza={pieza} modo="editar" />
    </div>
  );
};

export default EditarPieza;
