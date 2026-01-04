import React, { useState } from 'react'
import Data from '../../Data.json'
import Prod from '../components/Prod'

const Products = () => {
  const [products] = useState(Data.products)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {products.map(p => (
        <Prod key={p.id} product={p} />
      ))}
    </div>
  )
}

export default Products
