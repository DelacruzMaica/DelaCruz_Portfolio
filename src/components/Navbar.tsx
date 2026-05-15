function Navbar(){
    const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

    return(
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 fixed-top">

      <a className="navbar-brand fw-bold" href="#">
        My Portfolio
      </a>

      <div className="collapse navbar-collapse" id="navbarNav">

        <ul className="navbar-nav ms-auto">

          <li className="nav-item">
            <button
              className="nav-link btn btn-link text-white"
              onClick={() => scrollToSection("About")}
            >
              About
            </button>
          </li>

          <li className="nav-item">
            <button
              className="nav-link btn btn-link text-white"
              onClick={() => scrollToSection("Projects")}
            >
              Projects
            </button>
          </li>

          <li className="nav-item">
            <button
              className="nav-link btn btn-link text-white"
              onClick={() => scrollToSection("Contact")}
            >
              Contact
            </button>
          </li>

        </ul>

      </div>

    </nav>

    );
}
export default Navbar;