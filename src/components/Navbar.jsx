import React, { useContext } from 'react'
import {BsCart} from 'react-icons/bs'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/ContextProvider'
const Navbar = () => {
    const {cart} = useContext(CartContext)
    console.log(cart.length)
  return (
    <>
    <div className='bg-gray-800 text-white flex justify-between w-100%  m-1 p-3'>
     <Link to="/" className=''>shop</Link>
      <Link to="/cart"><BsCart/>{cart.length}</Link>

    </div>
      
    </>
  )
}

export default Navbar
