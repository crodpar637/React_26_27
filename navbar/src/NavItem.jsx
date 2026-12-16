function NavItem({ url, titulo, dropdown }) {
  return (
    <>
      {dropdown ? (
        <li>
          <a className="dropdown-item" href={url}>
           {titulo}
          </a>
        </li>
      ) : (
        <li className="nav-item">
          <a className="nav-link" href={url}>
            {titulo}
          </a>
        </li>
      )}
    </>
  );
}

export default NavItem;
