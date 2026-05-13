import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CategoriesDetails from './pages/CategoriesDetails'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import AllProducts from './pages/AllProducts'
import Product from './pages/Product'
import Cart from './pages/Cart'
import AddAddress from './pages/AddAddress'
import MyOrders from './pages/MyOrders'
import Seller from './pages/Seller'
import Login from './components/login'
import OrderConfirmation from './pages/orderConfirmation'


const App = () => {
  return (
    <div  >
       <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        pauseOnHover
        theme="colored"
      />
     <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/categoriesDetails' element={<CategoriesDetails/>}/>
        <Route path='/all-products' element={<AllProducts/>}/>
        <Route path='/product' element={<Product/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/add-address' element={< AddAddress/>}/>
        <Route path='/my-orders' element={<MyOrders/>}/>
        <Route path='/seller' element={<Seller/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/order-confermation' element={<OrderConfirmation/>}/>
         

        
        
      </Routes>
      
    </div>
  )
}

export default App;
