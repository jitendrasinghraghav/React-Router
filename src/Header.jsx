import React from 'react'
import { Link } from "react-router";

const Header = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "lightpink",
        padding: "0px 15px",
      }}
    >

      <div>
        Technosters
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <Link to="/">
          <h3>Home</h3>
        </Link>
        <Link to="/about">
          <h3>About</h3>
        </Link>
        <Link to="/services">
          <h3>Services</h3>
        </Link>
        <Link to="/products">
          <h3>Products</h3>
        </Link>
        <Link to="/contact">
          <h3>Contact</h3>
        </Link>
        <Link to="/blog">
          <h3>Blog</h3>
        </Link>
        <Link to="/dashboard">
          <h3>Dashboard</h3>
        </Link>
        <Link to="/login">
          <h3>Login</h3>
        </Link>
        <Link to="/signup">
          <h3>Signup</h3>
        </Link>
        <Link to="/cart">
          <h3>Cart</h3>
        </Link>

      </div>

    </div>
  )
}

export default Header
