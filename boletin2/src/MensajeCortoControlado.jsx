import { useState } from "react";

function MensajeCortoControlado(){
    const [texto, setTexto] = useState("");

    function handleChange(e){
        setTexto(e.target.value);
    }

    let quedan = 20-texto.length > 0 ? 20-texto.length : 0;

    return (
        <>
            <h5>Mensaje Corto Controlado</h5>
            <input type="text" value={texto} onChange={handleChange}/>
            <p>Quedan {quedan} caracteres</p>
            <button disabled={texto.length > 20}>Publicar</button>
        </>
    )

}

export default MensajeCortoControlado;