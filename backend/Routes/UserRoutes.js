import express from "express";
import {  addAddress, addToCart, calculateTotalAmountOFProductsInCart, getAddress, getAllitemsFromcart, getAllProductImages, getAllProducts, getCartCount, getOrders, getUserData, login, logout, placeOrder, register, removeFromCart, subtractFromCart } from "../Controller/UserController.js";
import userAuth from "../Middleware/userAuth.js";
import { productModel } from "../Modles/userModel.js";
import { imagesModel } from "../Modles/userModel.js";
import multer from "multer";


const userRouter=express.Router();

userRouter.post('/register',register);
userRouter.post('/login',login);
userRouter.post('/logout',logout);
userRouter.get('/get-user-data',userAuth,getUserData);
userRouter.post('/add-to-cart',addToCart);
userRouter.post('/subtract-from-cart',subtractFromCart);
userRouter.get('/get-all-products-from-cart',getAllitemsFromcart);
userRouter.post('/remove-from-cart',removeFromCart);
userRouter.post('/add-address',addAddress);
userRouter.get('/get-all-products',getAllProducts);
userRouter.get('/get-cart-count',getCartCount);
userRouter.get('/get-all-products-images',getAllProductImages);
userRouter.get('/get-user-address',getAddress);
userRouter.get('/get-products-total-value',calculateTotalAmountOFProductsInCart);
userRouter.post('/place-order',placeOrder);
userRouter.get('/get-orders',getOrders);



  
 
export default userRouter;