// import React, { useContext } from 'react'
// import { CartContext } from '../context/ContextProvider'
// import CartProduct from '../components/CartProduct'
// import { totalItems, totalPrices } from '../context/CartReducer'
// import { sendemail } from '../utils/sendemail'

// const Cart = () => {
//     const {cart} = useContext(CartContext)

//     const handleCheckout = async () => {
//   if (cart.length === 0) {
//     alert("Cart is empty");
//     return;
//   }
//   try {
//     await sendemail({
//   totalItems: totalItems(cart),   
//   totalPrice: totalPrices(cart), 
// });
//     alert("✅ Order placed! Email sent successfully.");
//     console.log(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)

//   } catch (error) {
//     console.error(error);
//     alert(" Email failed to send");
//   }
// };
//   return (
//     <>
//       <div className='container'>
//         <div className='row'>
//             <div className='col-8'>
//           {cart.map((p) => (
//             <CartProduct key={p.id} product={p} />
//           ))}
//             </div>
//             <div className="col-4 w-full md:w-1/3">
//   <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
//     <h5 className="text-lg font-semibold text-gray-800 flex justify-between mb-3">
//       <span>Total Items: {totalItems(cart)}</span>
//       <span className="font-bold"></span>
//     </h5>

//     <h5 className="text-lg font-semibold text-gray-800 flex justify-between mb-6">
//       <span>Total Price: ${totalPrices(cart)}</span>
//       <span className="font-bold text-indigo-600"></span>
//     </h5>
//     <button
//   className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
//   onClick={handleCheckout}
// >
//   Checkout
// </button>

//   </div>
// </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default Cart
import React, { useContext } from 'react'
import { CartContext } from '../context/ContextProvider'
import CartProduct from '../components/CartProduct'
import { totalItems, totalPrices } from '../context/CartReducer'
import { sendemail } from '../utils/sendemail'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const { cart } = useContext(CartContext)
const navigate = useNavigate()

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert("Cart is empty")
      return
    }

    try {
      await sendemail({
        totalItems: totalItems(cart),
        totalPrice: totalPrices(cart),
      })

      alert("✅ Order placed! Email sent successfully.")
navigate("/sent")
    } catch (error) {
      console.error(error)
      alert(" Email failed to send")
    }
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-8">
          {cart.map(p => (
            <CartProduct key={p.id} product={p} />
          ))}
        </div>

        <div className="col-4 w-full md:w-1/3">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
            <h5 className="text-lg font-semibold mb-3">
              Total Items: {totalItems(cart)}
            </h5>

            <h5 className="text-lg font-semibold mb-6">
              Total Price: ${totalPrices(cart)}
            </h5>

            <button
              className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
