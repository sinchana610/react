import React from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'

const Navbar = ({len}) => {
  return (
    <div>
      <div className="navbar">
        <Link to="/">Product</Link>
        <Link to="/cart">Cart <span>{len}</span></Link>
      </div>
    </div>
  )
}

export default Navbar
