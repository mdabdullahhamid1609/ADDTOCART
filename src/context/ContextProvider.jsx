// // import React, { useReducer } from 'react'
// // import { useState } from 'react'
// // const ContextProvider = () => {
// //     const [count , setCount] = useState(0);
// //     // const [count , dispatch] = useReducer(reducer, 0)
// //     const add = ()=>{
// //         setCount((prev => (prev + 1
// //         )))
// //     }
// //     const decrement= () =>{
// //         setCount((prev) => {
// //             return prev - 1
// //         })
// //     }
// //   return (
// //     <div>
// //       <h1>{count}</h1>
// //       <button onClick={add}>increment</button> <br />
// //       <button onClick={decrement}>decrement</button> 
// //     </div>
// //   )
// // }

// // export default ContextProvider
// // import React, { useReducer } from 'react'

// // const ContextProvider = () => {
// //     const reducer = (state, action) => {
// //     console.log(state, action);
// //     if(action.type === "increment"){
// //         return state + 1
// //     } if(action.type === "decrement"){
// //         return state - 1
// //     }

// //     }
// //     const [count ,dispatch] = useReducer(reducer, 0);
// //     console.log(useReducer(reducer, 0));
    
// //   return (
// //     <>
// //     <h1>{count}</h1>
// //     <button onClick={() => dispatch({type: "increment"})}>increment</button> <br />
// //     <button  onClick={()=> dispatch({type: "decrement"})}>decrement</button>
      
// //     </>
// //   )
// // }

// // export default ContextProvider

// import React, { createContext, useReducer } from "react";
// import CartReducer from "./CartReducer";

// export const CartContext = createContext();

// const ContextProvider = ({ children }) => {
//   const [cart, dispatch] = useReducer(CartReducer, []);

//   return (
//     <CartContext.Provider value={{ cart, dispatch }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export default ContextProvider;

import React, { createContext, useReducer, useEffect } from "react";
import CartReducer from "./CartReducer";

export const CartContext = createContext();

const initialCart = () => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
};

const ContextProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(CartReducer, [], initialCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default ContextProvider;
