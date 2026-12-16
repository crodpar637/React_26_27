import { useRef, useState } from "react";

function FormNoControlado() {
  const refs = useRef({ nombre: null, apellidos: null, email: null });
  const [errores, setErrores] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    // Recupero los datos del formulario
    const datos = {
      nombre: refs.current.nombre.value,
      apellidos: refs.current.apellidos.value,
      email: refs.current.email.value,
    };
    setErrores({
      nombre: !datos.nombre.trim() ? "Obligatorio" : "",
      apellidos: datos.apellidos.length < 2 ? "Mín. 2 letras" : "",
      email: !datos.email.includes("@") ? "Email inválido" : "",
    });
  };
  return (
    <>
      <h5>Formulario no controlado</h5>

      <form onSubmit={handleSubmit}>
        <input ref={(el) => (refs.current.nombre = el)} defaultValue="" />
        <span>{errores.nombre}</span>
        <br />
        <input ref={(el) => (refs.current.apellidos = el)} defaultValue="" />
        <span>{errores.apellidos}</span>
        <br />
        <input ref={(el) => (refs.current.email = el)} defaultValue="" />
        <span>{errores.email}</span>
        <br />
        <button type="submit">Enviar</button>
      </form>
    </>
  );
}

export default FormNoControlado;
