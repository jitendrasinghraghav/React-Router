import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Prodects = () => {
  return (
    <div>
      <h1>Prodects</h1>
      <Link to={"productId"}>
      <button>ProductDetails</button>
      </Link>
      <Outlet />
    </div>
  )
}

export default Prodects
