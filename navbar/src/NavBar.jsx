import NavItem from "./NavItem";
import NavItemDropDown from "./NavItemDropdown";

function NavBar({ datos }) {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            {datos.titulo}
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {datos.items.map((item) =>
                item.dropdown ? (
                  <NavItemDropDown datos={item} />
                ) : (
                  <NavItem url={item.url} titulo={item.titulo} dropdown={false}/>
                ),
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default NavBar;
