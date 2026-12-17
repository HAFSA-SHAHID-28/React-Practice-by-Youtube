import React from "react";
import { Link } from "react-router-dom";
const Navbar = (props) => {
  return (
    <nav className="navbar md:navbar-expand bg-1 border-bottom" data-bs-theme={props.mode}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          {props.title}
        </Link>

        <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" aria-hidden="true"></span>
        </button>

        <dialog className="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
          <div className="drawer-header">
            <h5 className="drawer-title" id="navbarDrawerLabel">
              Menu
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
          </div>

          <div className="drawer-body mb-2 md:mb-0">
            <ul className="nav navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>
            </ul>

            <div className="form-field">
              <div className="switch">
                <input type="checkbox" id="switchMdLabel" role="switch" checked={props.mode === "dark"} onChange={props.toggleMode} />
              </div>
              <label htmlFor="switchMdLabel" className="fg-body">
                {props.mode === "light" ? "Enable Dark Mode" : "Enable Light Mode"}
              </label>
            </div>
          </div>
        </dialog>
      </div>
    </nav>
  );
};

export default Navbar;
