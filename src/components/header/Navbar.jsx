import React from 'react'
import './navbar.css'

const Navbar = () => {
  return (
    <div>
      <nav className="navbar">
        <ul className="nav-links">
          <li>Inicio</li>
          <li>Populares</li>
          <li>Estrenos</li>
          <li>Terror</li>
          <li>Drama</li>
          <li>Comedia</li>
          <li>Ficción</li>
        </ul>
        <input type="text" placeholder="Buscar película" className="search" />
      </nav>
    </div>
  )
}

export default Navbar
