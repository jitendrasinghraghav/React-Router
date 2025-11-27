import React from 'react'
import { Link } from 'react-router-dom'

const Contact = () => {
  return (
    <div>
      <h1>Contact</h1>
      <Link to={"/about"}>
      <button>Go to about page</button>
      </Link>
    </div>
  )
}

export default Contact
