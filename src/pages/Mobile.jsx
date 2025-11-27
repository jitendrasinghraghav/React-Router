import React from 'react'
import { useNavigate } from 'react-router-dom'

const Mobile = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Mobile</h1>
      <button onClick={()=>navigate('/product/1')}>Product</button>
    </div>
  )
}

export default Mobile
