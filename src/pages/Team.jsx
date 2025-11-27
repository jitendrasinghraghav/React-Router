import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Team = () => {
  return (
    <div>
      <h1>Team</h1>
      <Link to={"member/12"}>
      <button>Member</button>
      </Link>
      <Outlet/>
    </div>
  )
}

export default Team
