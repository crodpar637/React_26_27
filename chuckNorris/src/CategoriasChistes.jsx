import * as React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

function CategoriasChistes() {
  const [categoria, setCategoria] = useState("");
  const [categorias, setCategorias] = useState(["food", "sports"]);
  const [isLoading, setIsLoading] = useState(true);

  const handleChange = (event) => {
    setCategoria(event.target.value);
  };

  useEffect(() => {
      if (isLoading) {
        async function fetchData() {
          try {
            const response = await fetch(
              "https://dog.ceo/api/breeds/image/random"
            );
            if (response.ok) {
              const dog = await response.json();
              setImageUrl(dog.message);
              setError(null);
              setIsLoading(false);
            } else {
              setError("Hubo un error al obtener el perrito. Error del servidor.");
            }
          } catch (error) {
            setError("No pudimos hacer la solicitud para obtener el perrito. Error de red.");
          }
        }
        fetchData();
      }
    }, [isLoading]);






  if (isLoading) {
    return (
      <Box sx={{ display: "flex" }}>
        <CircularProgress aria-label="Loading…" />
      </Box>
    );
  }

  return (
    <>
      <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="categoria-label">Categoria</InputLabel>
        <Select
          labelId="categoria-label"
          id="lstCategorias"
          value={categoria}
          onChange={handleChange}
        >
          {categorias.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </>
  );
}

export default CategoriasChistes;
