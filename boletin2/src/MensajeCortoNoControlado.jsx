import { useRef } from "react";

function MensajeCortoNoControlado() {
  const refTexto = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault(); // No se produzca envío de datos al servidor
   
    if (refTexto.current?.value.length > 20) {
      alert("Se ha rebasado el límite permitido");
    } else {
      alert("El mensaje es válido");
    }
  };

  return (
    <>
      <h5>Mensaje Corto No Controlado</h5>
      <form onSubmit={handleSubmit}>
        <input type="text" ref={refTexto} defaultValue="" />
        <input type="submit" value="Publicar" />
      </form>
    </>
  );
}

export default MensajeCortoNoControlado;
