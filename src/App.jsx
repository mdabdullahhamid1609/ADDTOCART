import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Cart from './pages/Cart'
import Products from './pages/products'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sucessfull from './pages/Sucessfull'
function App() {

  return (
    <>
      <h1>Shopping Cart</h1>
      <BrowserRouter >
      <Navbar/>
      <Routes >
        <Route path="/" element={<Products />}/>
        <Route path="/cart" element={<Cart />}/>
        <Route path="/sent" element={<Sucessfull />}/>

      </Routes>


      <Footer />  
      </BrowserRouter>
    </>
  )
}

export default App
