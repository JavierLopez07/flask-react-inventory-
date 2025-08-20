import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTrash, FaEdit } from "react-icons/fa";
import "./ListaPiezas.css";
import { formatearFechaISO } from "../utils/formatearFecha";

function ListaPiezas({ rol }) {
  const [piezas, setPiezas] = useState([]);
  const [filtroMotivo, setFiltroMotivo] = useState("");
  const [filtroResponsable, setFiltroResponsable] = useState("");
  const [filtroEstacion, setFiltroEstacion] = useState("");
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

  // Extraer valores únicos para los filtros
  const motivosUnicos = [...new Set(piezas.map((p) => p.motivo))];
  const responsablesUnicos = [...new Set(piezas.map((p) => p.responsable))];
  const estacionesUnicas = [...new Set(piezas.map((p) => p.linea_estacion))];

  // Aplicar filtros
  const piezasFiltradas = piezas.filter((p) => {
    return (
      (filtroMotivo === "" || p.motivo === filtroMotivo) &&
      (filtroResponsable === "" || p.responsable === filtroResponsable) &&
      (filtroEstacion === "" || p.linea_estacion === filtroEstacion)
    );
  });

  return (
    <div>
      <h2>Piezas fuera de línea</h2>

      <div className="filtros">
        <label>
          Motivo:
          <select value={filtroMotivo} onChange={(e) => setFiltroMotivo(e.target.value)}>
            <option value="">Todos</option>
            {motivosUnicos.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>

        <label>
          Responsable:
          <select value={filtroResponsable} onChange={(e) => setFiltroResponsable(e.target.value)}>
            <option value="">Todos</option>
            {responsablesUnicos.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </label>

        <label>
          Estación:
          <select value={filtroEstacion} onChange={(e) => setFiltroEstacion(e.target.value)}>
            <option value="">Todas</option>
            {estacionesUnicas.map((e) => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>
        </label>
      </div>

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
          {piezasFiltradas.length === 0 ? (
            <tr>
              <td colSpan="7">No hay piezas que coincidan con el filtro</td>
            </tr>
          ) : (
            piezasFiltradas.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.serial_no}</td>
                <td>{p.motivo}</td>
                <td>{formatearFechaISO(p.fecha)}</td>
                <td>{p.responsable}</td>
                <td>{p.linea_estacion}</td>
                <td>
                  <button
                    onClick={() => navigate(`/editar/${p.id}`)}
                    className="boton-editar"
                  >
                    <FaEdit /> Editar
                  </button>
                  {rol === "admin" && (
                    <button
                      onClick={() => handleEliminar(p.id)}
                      className="boton-eliminar"
                    >
                      <FaTrash /> Eliminar
                    </button>
                  )}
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
