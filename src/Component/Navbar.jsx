import React from 'react'
import { Link } from "react-router-dom"


const Navbar = () => {
  return (
     <div className="div">
    <nav>
         <h1 className="logo">Tech365 </h1>
         
       <ul className='link'>
         <Link to='/'className='link1'>Home</Link>
        <Link to='/services' className='link1'>Service</Link>
        <Link to='/login' className='link1'>Register</Link>
      
       </ul>
        

      
         
    </nav>
    </div>
  )
}

export default Navbar