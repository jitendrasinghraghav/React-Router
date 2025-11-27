import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Services = () => {
  return (
    <div>
      <h1>Services</h1>
      <Link to={"web"}>
      <button >WebService</button>
      </Link>
      <Link to={"app"}>
      <button>AppService</button>
      </Link>
       <Outlet />
    </div>
  )
}

export default Services
