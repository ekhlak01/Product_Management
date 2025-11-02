import React from 'react'

import { Link, NavLink } from 'react-router-dom'
import "../assets/style/Navbar.css"

const Navbar = () => {
  return (
    <>
      <div className="navbar">
      <div className="part1">
        <Link to="/home" className="title-link no-link  ">Product</Link>
      </div>

      <div className="part2">
        <ul>
          <li>
            <Link to="/cart">
              Cart <i className="fa-solid fa-cart-shopping"></i>
            </Link>
          </li>
          <li>
            <Link to="/product">
              Product <i className="fa-solid fa-database"></i>
            </Link>
          </li>
          <li>
            <Link to="/addproduct">
              Add Product <i className="fa-solid fa-database"></i>
            </Link>
          </li>
        </ul>
      </div>
    </div>
    

    </>
  )
}

export default Navbar