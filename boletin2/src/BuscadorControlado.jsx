import { useState } from "react";

// ==========================================
// COMPONENTE CONTROLADO
// ==========================================
function BuscadorControlado() {
  const [modulo, setModulo] = useState("Desarrollo de Interfaces");
  const [resultado, setResultado] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setResultado(`Buscando módulo (Controlado): "${modulo}"`);
  };

  const handleLimpiar = () => {
    // Al actualizar el estado a "", React re-renderiza y vacía el input
    setModulo("");
    setResultado("");
  };

  return (
    <section
      style={{
        border: "1px solid #ccc",
        padding: "1rem",
        marginBottom: "1rem",
        boxShadow: "5px 5px grey"
      }}
    >
      <h2>Enfoque Controlado</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="modulo-ctrl">Módulo DAM: </label>
        <input
          id="modulo-ctrl"
          type="text"
          value={modulo}
          onChange={(e) => setModulo(e.target.value)}
        />
        <button type="submit" style={{ marginLeft: "0.5rem" }}>
          Buscar
        </button>
        <button
          type="button"
          onClick={handleLimpiar}
          style={{ marginLeft: "0.5rem" }}
        >
          Limpiar
        </button>
      </form>
      <p>
        <small>
          Estado actual en React: <strong>"{modulo}"</strong>
        </small>
      </p>
      {resultado && <p>{resultado}</p>}
    </section>
  );
}
export default BuscadorControlado;
