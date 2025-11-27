import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Settings = () => {
  return (
    <div>
      <h1>Settings</h1>
      <Link to={"security"}>
      <button>Security</button>
      </Link>
      <Outlet/>
    </div>
  )
}

export default Settings
