import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import NavBar from "./NavBar";
import Multicheck from "./Multicheck";

function App() {
  const datos = {
    titulo: "Opticalia",
    items: [
      { titulo: "Contacto", url: "https://google.es", dropdown: false },
      { titulo: "Ofertas", url: "https://elpais.es", dropdown: false },
      {
        titulo: "Lentillas",
        dropdown: true,
        items: [
          {
            titulo: "Lentillas diarias",
            url: "https://elpais.es",
            dropdown: true,
          },
          {
            titulo: "Lentillas mensuales",
            url: "https://elpais.es",
            dropdown: true,
          },
        ],
      },
      {
        titulo: "Lentillas",
        dropdown: true,
        items: [
          {
            titulo: "Lentillas diarias",
            url: "https://elpais.es",
            dropdown: true,
          },
          {
            titulo: "Lentillas mensuales",
            url: "https://elpais.es",
            dropdown: true,
          },
        ],
      },
      { titulo: "Contacto", url: "https://google.es", dropdown: false },
      { titulo: "Contacto", url: "https://google.es", dropdown: false },
      { titulo: "Contacto", url: "https://google.es", dropdown: false },
    ],
  };

  const checkboxes = [
    { name: "Piña", value: "0", text: "Piña" },
    { name: "Chorizo", value: "1", text: "Chorizo" },
    { name: "York", value: "2", text: "York" },
    { name: "Aceituna", value: "3", text: "Aceituna" },
    { name: "Bacon", value: "4", text: "Bacon" },
    { name: "Pollo", value: "5", text: "Pollo" },
  ];

  return (
    <>
      {/* <NavBar datos={datos} /> */}
      <h1>Pizza de 3 ingredientes 9,95 €</h1>
      <Multicheck maxcheck={3} checkboxes={checkboxes} />
      <h1>Pizza de 2 ingredientes 6 €</h1>
      <Multicheck maxcheck={2} checkboxes={checkboxes} />
    </>
  );
}

export default App;
