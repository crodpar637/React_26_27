import { useState, useEffect } from "react";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState(null);
  const [error, setError] = useState(null)

  const fetchRandomDog = () => {
    setIsLoading(true); // ⬅️ esto es nuevo (comparando con lo que hay en el useEffect)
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

  if (error) { // ⬅️ mostramos el error (si es que existe)
    return (
      <div>
        <h1>{error}</h1>
        <button onClick={fetchRandomDog}>Volver a intentarlo</button>
      </div>
    );
  }

  return (
    <>
      {isLoading ? (
        <div>
          <h1>Cargando...</h1>
        </div>
      ) : (
        <div>
          <img
            src={imageUrl}
            style={{ height: "200px" }}
            alt="Imagen de perrito aleatoria"
          />
          <button onClick={fetchRandomDog}>¡Otro perrillo!</button>
        </div>
      )}
    </>
  );
}

export default App;
