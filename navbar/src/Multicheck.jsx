import { useState } from "react";
import Checkbox from "./Checkbox";

function Multicheck( props) {
  const [numChecked, setNumChecked] = useState(0);

  function handleOnChange(e) {
    if (e.target.checked) {
      // Han marcado un checkbox
      if (numChecked + 1 <= props.maxcheck) {
        setNumChecked(numChecked + 1);
      } else {
        // e.preventDefault(); // Desmarcar el checkbox ASI NO
        e.target.checked = false;// Desmarcar el checkbox 
      }
    } else {
      // Han desmarcado un checkbox
      setNumChecked(numChecked - 1);
    }
  }

  return (
    <>
      {props.checkboxes.map((chk) => (
        <Checkbox
          key={chk.value}
          name={chk.name}
          text={chk.text}
          value={chk.value}
          manejador={handleOnChange}
        />
      ))}
      <p>Marque {props.maxcheck} ingredientes como máximo</p>
    </>
  );
}

export default Multicheck;
