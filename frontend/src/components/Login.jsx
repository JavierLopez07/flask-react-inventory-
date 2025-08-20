import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      alert(res.data.mensaje);
      localStorage.setItem("usuario", res.data.username);
      localStorage.setItem("rol", res.data.rol);
      onLogin(); // actualiza estado en App.jsx
      navigate("/");
    } catch (err) {
      alert("Credenciales inválidas");
      console.error("Error de login:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Iniciar sesión</h2>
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
      <button type="submit">Entrar</button>
      <button type="button" onClick={() => navigate("/register")}>
        Crear cuenta
      </button>
    </form>
  );
}

export default Login;
