import { Button } from 'bootstrap';
import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {

  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const handleLogin = () => {
    navigate('/login');
  }
  const handleRegister = () => {
    navigate('/register');
  }
  const handleLogout = () => {
    localStorage.clear()
    navigate('/');
  }
  const handleProfile = () => {
    navigate('/profile')
  }
  return (
    <div className="container">
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Navbar</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" to="/" >Home</Link>

              </li>

              {
                role === "user" &&
                <>
                  <li className="nav-item">

                    <Link className="nav-link active" to="/shop" >Shop</Link>

                  </li>
                  <li className="nav-item">

                    <Link className="nav-link active" to="/about" >About</Link>

                  </li>
                  <li className="nav-item">

                    <Link className="nav-link active" to="/contact" >Contact</Link>


                  </li>
                  <li className="nav-item">

                    <Link className="nav-link active" to="/add-to-cart" >Add To Cart</Link>

                  </li>
                </>
              }

              {
                role === "admin" &&
                <>
                  <li className="nav-item">
                    <Link className="nav-link active" to="/manage-products" >Manage Products</Link>
                  </li>
                  <li className='nav-item'>
                    <Link className="nav-link active" to="/manage-categorys" >Manage Category</Link>
                  </li>
                </>
              }
            </ul>
            {
              token ?
                <>
                  <button className="btn btn-success me-2" onClick={handleProfile}>Profile</button>
                  <button className='btn btn-danger me-2' onClick={handleLogout} type='submit'>Logout</button>
                </>
                :
                <>
                  <button onClick={handleLogin} className="btn btn-outline-success me-2" type="submit">Login</button>
                  <button onClick={handleRegister} className="btn btn-success" type="submit">Register</button>
                </>
            }
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar;