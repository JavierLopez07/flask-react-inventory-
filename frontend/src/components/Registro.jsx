import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Registro() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    rol: "editor", // valor por defecto
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );
      alert(res.data.mensaje);
      navigate("/login");
    } catch (err) {
      if (err.response?.status === 409) {
        alert("El usuario ya existe");
      } else {
        alert("Error al registrar usuario");
      }
      console.error("Registro fallido:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registro de usuario</h2>
      <input
        name="username"
        placeholder="Usuario"
        value={form.username}
        onChange={handleChange}
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Contraseña"
        value={form.password}
        onChange={handleChange}
        required
      />
      <select name="rol" value={form.rol} onChange={handleChange}>
        <option value="editor">Editor</option>
        <option value="admin">Admin</option>
      </select>
      <button type="submit">Registrar</button>
    </form>
  );
}

export default Registro;
