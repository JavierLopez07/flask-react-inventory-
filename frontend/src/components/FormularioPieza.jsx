import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function FormularioPieza({ pieza, modo = "crear", onPiezaGuardada }) {
  const [form, setForm] = useState({
    serial_no: "",
    motivo: "",
    responsable: "",
    linea_estacion: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (modo === "editar" && pieza) {
      setForm({
        serial_no: pieza.serial_no || "",
        motivo: pieza.motivo || "",
        responsable: pieza.responsable || "",
        linea_estacion: pieza.linea_estacion || "",
      });
    }
  }, [pieza, modo]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Agregar fecha actual en formato ISO
    const piezaConFecha = {
      ...form,
      fecha: new Date().toISOString(), // ← Aquí se agrega la fecha
    };

    const url =
      modo === "editar"
        ? `http://localhost:5000/api/piezas/${pieza.id}`
        : "http://localhost:5000/api/piezas";

    const method = modo === "editar" ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(piezaConFecha),
    })
      .then((res) => res.json())
      .then((data) => {
        if (onPiezaGuardada) onPiezaGuardada(data);
        if (modo === "crear") {
          setForm({
            serial_no: "",
            motivo: "",
            responsable: "",
            linea_estacion: "",
          });
          alert("Pieza agregada");
        } else {
          alert("Pieza actualizada");
          navigate("/");
        }
      })
      .catch((err) => {
        console.error("Error al guardar la pieza:", err);
        alert("Hubo un error al guardar la pieza.");
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="serial_no"
        placeholder="Serial"
        value={form.serial_no}
        onChange={handleChange}
        required
      />
      <select
        name="motivo"
        value={form.motivo}
        onChange={handleChange}
        required
      >
        <option value="">Motivo</option>
        <option value="Pieza rota">Pieza rota</option>
        <option value="Falla de maquina">Falla de maquina</option>
        <option value="Paro planeado">Paro planeado</option>
        <option value="Otros">Otros</option>
      </select>
      <input
        name="responsable"
        placeholder="Responsable"
        value={form.responsable}
        onChange={handleChange}
        required
      />
      <input
        name="linea_estacion"
        placeholder="Estación"
        value={form.linea_estacion}
        onChange={handleChange}
        required
      />
      <button type="submit">
        {modo === "editar" ? "Actualizar pieza" : "Agregar pieza"}
      </button>
    </form>
  );
}

export default FormularioPieza;
