import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
const NavBar = () => {
  return (
    <div>
      <nav
        className="navbar navbar-expand-lg
       navbar-dark bg-success"
      >
        <div className="container">
          <Link className="navbar-brand" to="/">
            Habit tracker
          </Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav mr-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Add New habit
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/view-weekly">
                  View Weekly
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
