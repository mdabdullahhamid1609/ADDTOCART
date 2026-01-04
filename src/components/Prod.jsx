import React, { createContext } from 'react'
import { useContext } from 'react'

import { CartContext } from '../context/ContextProvider'
const Prod = ({ product }) => {
    const {dispatch} = useContext(CartContext)
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {product.title}
        </h3>

        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-indigo-600">
            ${product.price}
          </span>

          <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700 capitalize">
            {product.quantity}
          </span>
        </div>

        <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        onClick={() => dispatch({type: "ADD", product: product})}>
         
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default Prod
