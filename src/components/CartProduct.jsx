import React from 'react'
import { useContext } from 'react'
import { CartContext } from '../context/ContextProvider'
const CartProduct = ({ product }) => {
    const {cart, dispatch} = useContext(CartContext)
    const increase = (id) => {
        const index = cart.findIndex(p => p.id === id)
        if( cart[index].quantity < 10){
             dispatch({type: "increase", id})
             console.log(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)

        }
    } 
    const decrease = (id) => {
        const index = cart.findIndex(p => p.id === id)
        if( cart[index].quantity > 1){
             dispatch({type: "decrease", id})
        }
    }
  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-md mb-4">
      
      {/* Image */}
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-24 h-24 object-cover rounded-md"
      />

      {/* Details */}
      <div className="flex-1">
        <h4 className="text-lg font-semibold text-gray-800">
          {product.title}
        </h4>

        <p className="text-indigo-600 font-bold mt-1">
          ${product.price}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3 mt-3">
          <button className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
          onClick={() => decrease(product.id)}>
            <b>-</b>
          </button>

          <span className="px-3 py-1 border rounded">
            {product.quantity}
          </span>

          <button className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
          onClick={() => increase(product.id)}>
            <b>+</b>
          </button>
        </div>
      </div>

      {/* Remove Button */}
      <button className="text-red-500 hover:text-red-700 font-semibold"
      
              onClick={() => dispatch({ type: "REMOVE", id: product.id })}>
        Remove
      </button>
    </div>
  )
}

export default CartProduct
