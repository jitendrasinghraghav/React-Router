import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const About = () => {
  return (
    <div>
      <h1>About</h1>
      <Link to={"team"}>
      <button >Team</button>
      </Link>
      <Link to={"company"}>
      <button >Company</button>
      </Link>
      
      <Outlet />
    </div>
  )
}

export default About;
