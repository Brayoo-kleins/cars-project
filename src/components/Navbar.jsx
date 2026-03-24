import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <section className="row">
      <div className="col-md-12">
        <nav className="navbar navbar-expand-md navbar-light bg-primary">
          
          <Link to="/" className="navbar-brand">
            <b>Our Collections</b>
          </Link>

          {/* collapsable button */}
          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#navbarcollapse"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarcollapse">
            <div className="navbar-nav">
              <Link to="/" className="nav-link">Home</Link>
              
              <Link to="/addproduct" className="nav-link">Add Products</Link>
              
              <Link to="/products" className="nav-link">Purchase Products</Link>
              <Link to="/signin" className="nav-link">Signin</Link>
              <Link to="/signup" className="nav-link">Signup</Link>
            </div>
          </div>

        </nav>
      </div>
    </section>
  );
}

export default Navbar;