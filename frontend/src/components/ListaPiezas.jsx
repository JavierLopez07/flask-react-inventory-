import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTrash, FaEdit } from "react-icons/fa";
import "./ListaPiezas.css";

function ListaPiezas() {
  const [piezas, setPiezas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/piezas")
      .then((res) => res.json())
      .then((data) => setPiezas(data))
      .catch((err) => console.error("Error al obtener piezas:", err));
  }, []);

  const handleEliminar = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de que quieres eliminar esta pieza?"
    );
    if (!confirmar) return;

    try {
      const res = await fetch(`http://localhost:5000/api/piezas/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Pieza eliminada correctamente");
        setPiezas(piezas.filter((p) => p.id !== id));
      } else {
        const error = await res.json();
        alert("Error al eliminar: " + error.error);
      }
    } catch (err) {
      console.error("Error al eliminar:", err);
      alert("Hubo un problema al conectar con el servidor.");
    }
  };

  return (
    <div>
      <h2>Piezas fuera de línea</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Serial No</th>
            <th>Motivo</th>
            <th>Fecha</th>
            <th>Responsable</th>
            <th>Estación</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {piezas.length === 0 ? (
            <tr>
              <td colSpan="7">No hay piezas registradas</td>
            </tr>
          ) : (
            piezas.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.serial_no}</td>
                <td>{p.motivo}</td>
                <td>{p.fecha}</td>
                <td>{p.responsable}</td>
                <td>{p.linea_estacion}</td>
                <td>
                  <button
                    onClick={() => navigate(`/editar/${p.id}`)}
                    className="boton-editar"
                  >
                    <FaEdit /> Editar
                  </button>
                  <button
                    onClick={() => handleEliminar(p.id)}
                    className="boton-eliminar"
                  >
                    <FaTrash /> Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaPiezas;
