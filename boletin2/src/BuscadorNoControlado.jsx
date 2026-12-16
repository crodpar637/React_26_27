
import { useRef,useState } from "react";
// ==========================================
// COMPONENTE NO CONTROLADO
// ==========================================
function BuscadorNoControlado() {
  const inputRef = useRef(null);
  const formRef = useRef(null);
  const [resultado, setResultado] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const valorActual = inputRef.current.value;
    setResultado(`Buscando módulo (No Controlado): "${valorActual}"`);
  };

  // Opción A: Mutación directa del nodo del DOM
  const handleLimpiarMutacion = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    setResultado("");
  };

  // Opción B: Reset nativo del formulario HTML
  const handleLimpiarReset = () => {
    if (formRef.current) {
      formRef.current.reset();
    }
    setResultado("");
  };

  return (
    <section style={{ border: "1px solid #ccc", padding: "1rem",  boxShadow: "5px 5px grey" }}>
      <h2>Enfoque No Controlado</h2>
      <form ref={formRef} onSubmit={handleSubmit}>
        <label htmlFor="modulo-no-ctrl">Módulo DAM: </label>
        <input
          id="modulo-no-ctrl"
          type="text"
          defaultValue="Desarrollo de Interfaces"
          ref={inputRef}
        />
        <button type="submit" style={{ marginLeft: "0.5rem" }}>
          Buscar
        </button>
        <button
          type="button"
          onClick={handleLimpiarMutacion}
          style={{ marginLeft: "0.5rem" }}
        >
          Limpiar (Opción A: Mutación)
        </button>
        <button
          type="button"
          onClick={handleLimpiarReset}
          style={{ marginLeft: "0.5rem" }}
        >
          Limpiar (Opción B: Reset nativo)
        </button>
      </form>
      {resultado && <p>{resultado}</p>}
    </section>
  );
}

export default BuscadorNoControlado;