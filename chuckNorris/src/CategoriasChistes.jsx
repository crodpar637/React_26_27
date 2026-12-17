import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useState, useEffect } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

function CategoriasChistes({ changeCategoria }) {
  const [categoria, setCategoria] = useState("");
  const [categorias, setCategorias] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleChange = (event) => {
    setCategoria(event.target.value);
    changeCategoria(event.target.value); // Elevar el estado
  };

  const fetchCategorias = () => {
    setError(null);
    setIsLoading(true);
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          "https://api.chucknorris.io/jokes/categories",
        );
        if (response.ok) {
          const arrayCategorias = await response.json();

          setCategorias(arrayCategorias);
          setError(null);

        } else {
          setError("Hubo un error al obtener las categorias. Error del servidor.");
        }
      } catch {
        setError(
          "No pudimos hacer la solicitud para obtener las categorias. Error de red",
        );
      } finally {
        setIsLoading(false);
      }
    }

    if (isLoading) {
      fetchData();
    }
  }, [isLoading]);

  if (error) {
    return (
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h6" gutterBottom>
          {error}
        </Typography>
        <Button variant="contained" onClick={fetchCategorias}>
          Volver a intentarlo
        </Button>
      </Paper>
    );
  }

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
