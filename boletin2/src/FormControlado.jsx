import { useState } from "react";

function FormControlado() {
  const [form, setForm] = useState({ nombre: "", apellidos: "", email: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const errores = {
    nombre: !form.nombre.trim() ? "Obligatorio" : "",
    apellidos: form.apellidos.length < 2 ? "Mín. 2 letras" : "",
    email: !form.email.includes("@") ? "Email inválido" : "",
  };
  const valido = !errores.nombre && !errores.apellidos && !errores.email;
  return (
    <>
      <h5>Formulario controlado</h5>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Enviado");
        }}
      >
        <input name="nombre" value={form.nombre} onChange={handleChange} />
        <span>{errores.nombre}</span>
        <br />
        <input
          name="apellidos"
          value={form.apellidos}
          onChange={handleChange}
        />
        <span>{errores.apellidos}</span>
        <br />
        <input name="email" value={form.email} onChange={handleChange} />
        <span>{errores.email}</span>
        <br />
        <button disabled={!valido}>Enviar</button>
      </form>
    </>
  );
}

export default FormControlado;
