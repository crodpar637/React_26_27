import NavItem from "./NavItem";

function NavItemDropDown({ datos }) {
  return (
    <li className="nav-item dropdown">
      <a
        className="nav-link dropdown-toggle"
        href="#"
        role="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {datos.titulo}
      </a>
      <ul className="dropdown-menu">
        {datos.items.map((item) => (
          <NavItem key={item.url} url={item.url} titulo={item.titulo} dropdown={true} />
        ))}
      </ul>
    </li>
  );
}

export default NavItemDropDown;
