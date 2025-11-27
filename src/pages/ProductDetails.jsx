import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const ProductDetails = () => {
  return (
    <div>
      <h1>ProdectDetails</h1>
      <Link to={"reviews"}>
      <button>Reviews</button>
      </Link>
      <Link to={"specs"}>
      <button>Specs</button>
      </Link>
      <Outlet/>
    </div>
  )
}

export default ProductDetails
