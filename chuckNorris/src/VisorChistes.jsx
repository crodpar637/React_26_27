import Typography from "@mui/material/Typography";
import CategoriasChistes from "./CategoriasChistes";
import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";

function VisorChistes() {
  const [chiste, setChiste] = useState("");
  const [categoria, setCategoria] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  function changeCategoria(categoria) {
    setCategoria(categoria);
    setError(null);
    setIsLoading(true);
  }

  function fetchChiste() {
    setError(null);
    setIsLoading(true);
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const url = categoria
          ? `https://api.chucknorris.io/jokes/random?category=${encodeURIComponent(categoria)}`
          : "https://api.chucknorris.io/jokes/random";
        const response = await fetch(url);
        if (response.ok) {
          const datos = await response.json();

          setChiste(datos.value);
          setError(null);
        } else {
          setError("Hubo un error al obtener el chiste. Error del servidor.");
        }
      } catch {
        setError(
          "No pudimos hacer la solicitud para obtener el chiste. Error de red.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    if (isLoading) {
      fetchData();
    }
  }, [isLoading, categoria]);

  if (error) {
    return (
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h6" gutterBottom>
          {error}
        </Typography>
        <Button variant="contained" onClick={fetchChiste}>
          Volver a intentarlo
        </Button>
      </Paper>
    );
  }

  return (
    <>
      <Typography variant="h6" gutterBottom>
        Hechos de Chuck Norris
      </Typography>
      <CategoriasChistes changeCategoria={changeCategoria} />
      {isLoading ? (
        <>
          <Box sx={{ display: "flex" }}>
            <CircularProgress aria-label="Loading…" />
          </Box>{" "}
        </>
      ) : (
        <>
          <Typography variant="body1" gutterBottom>
            {chiste}
          </Typography>
          <Button variant="contained" onClick={fetchChiste}>
            Cargar otro hecho de Chuck Norris
          </Button>
        </>
      )}
    </>
  );
}

export default VisorChistes;
