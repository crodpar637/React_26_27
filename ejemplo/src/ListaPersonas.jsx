import { people } from "./data.js";
import { getImageUrl } from "./utils.js";

export default function ListaPersonas() {
  const quimicos = people.filter((person) => person.profession == "químico");
  const noQuimicos = people.filter((person) => person.profession != "químico");

  const listItemsQuimicos = quimicos.map((person) => (
    <li key={person.id}>
      <img src={getImageUrl(person)} alt={person.name} />
      <p>
        <b>{person.name}:</b>
        {" " + person.profession + " "}
        conocido/a por {person.accomplishment}
      </p>
    </li>
  ));
  const listItemsNoQuimicos = noQuimicos.map((person) => (
    <li key={person.id}>
      <img src={getImageUrl(person)} alt={person.name} />
      <p>
        <b>{person.name}:</b>
        {" " + person.profession + " "}
        conocido/a por {person.accomplishment}
      </p>
    </li>
  ));
  return (
    <>
      <article>
        <h1>Quimicos</h1>
        <ul>{listItemsQuimicos}</ul>
      </article>
      <article>
        <h1>No Quimicos</h1>
        <ul>{listItemsNoQuimicos}</ul>
      </article>
    </>
  );
}
