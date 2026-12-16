function Drink({ name }) {
  let parte = "grano";
  let cantidad = "80-185 mg/taza";
  let antiguedad = "1,000+ años";

  if (name == "té") {
    parte = "hoja";
    cantidad = "15-70 mg/taza";
    antiguedad = "4,000+ años";
  }

  return (
    <section>
      <h1>{name}</h1>
      <dl>
        <dt>Parte de la planta</dt>
        <dd>{parte}</dd>
        <dt>Contenido de cafeína</dt>
        <dd>{cantidad}</dd>
        <dt>Antigüedad</dt>
        <dd>{antiguedad}</dd>
      </dl>
    </section>
  );
}
export default Drink;