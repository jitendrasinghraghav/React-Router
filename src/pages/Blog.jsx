import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Blog = () => {
  return (
    <div>
      <h1>Blog</h1>
      <Link to={"blogDetails"}>
      <button>BlogDetails</button>
      </Link>
      <Outlet/>
    </div>
  )
}

export default Blog
