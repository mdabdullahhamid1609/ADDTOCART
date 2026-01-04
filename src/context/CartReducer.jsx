 export const totalItems = (cart) => {
    return cart.reduce((sum, product) => sum + product.quantity, 0)
}
 export const totalPrices = (cart) => {
    return cart.reduce((total, product) => total + product.quantity * product.price, 0)
}

const CartReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.product];
    case "REMOVE":
      return state.filter(item => item.id !== action.id)

    case "increase":
      return state.map(item =>
        item.id === action.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

    case "decrease":
      return state.map(item =>
        item.id === action.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      default:
      return state;
  }
};

export default CartReducer;
