import axios from "axios";
import {
  addressModel,
  cartModel,
  imagesModel,
  productModel,
  userModel,
  orderModel,
} from "../Modles/userModel.js";
import jwt from "jsonwebtoken";


export const register = async (req, res) => {
  try {
    const { email, phone, name, role, password } = req.body;

    if (!email || !phone || !name || !role || !password) {
      return res.json({ success: false, message: "missing Detials" });
    }
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.json({ success: false, message: "user Already Exists" });
    }
    const newUser = new userModel({
      name,
      email,
      role,
      phone,
      password,
    });
    await newUser.save();
    return res.json({ success: true, message: "Sign Up successfull!" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { phone, password, role } = req.body;
    if (!phone || !password || !role) {
      return res.json({ success: false, message: "missing Details" });
    }
    const newuser = await userModel.findOne({ phone, role });

    if (!newuser) {
      return res.json({ success: false, message: "user does not exist" });
    }
    if (password != newuser.password) {
      return res.json({ success: false, message: "password does not match!" });
    }

    const token = jwt.sign({ id: newuser._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    console.log(token);
    return res.json({
      success: true,
      data: token,
      message: "login SuccessFull",
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });
    return res.json({ success: true, message: "logged out" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
export const getUserData = async (req, res) => {
  try {
    console.log("hi in user");
    const { userId } = req.body;
    console.log(userId);

    const user = await userModel.findById({ _id: userId });
    console.log(user);
    if (!user) {
      return res.json({ success: false, message: "user not found" });
    }

    res.json({
      success: true,
      userData: {
        name: user.name,
        role: user.role,
        email: user.email,
        id: user._id,
        phone: user.phone,
      },
    });
  } catch (error) {
    return res.json({ succsess: false, message: error.message });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const allProducts = await productModel.find({});

    return res.json({ success: true, data: allProducts });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};



export  const addToCart = async (req, res) => {
  try{

  
  const { product_id, user_id } = req.body;
  if (!product_id || !user_id) {
    return res.json({ success: false, message: "missing Details" });
  }

  const existingProduct = await cartModel.findOne({ product_id });

  if (!existingProduct) {
    const newproduct = new cartModel({
      product_id,
      quantity: 1,
      user_id,
    });
    await newproduct.save();
  } 
  else {
    await cartModel.updateOne(
      { user_id ,product_id},
      { $inc: {quantity: 1 } }
    );
  }
  return res.json({success:true,message:"item Added To cart"});


}
catch(error){
  return res.json({success:false,message:error.message})
}
};

export const subtractFromCart= async(req,res)=>{
try{

const {user_id,product_id}=req.body;
if(!user_id || !product_id){
  return res.json({success:false,message:"missing deatils"})
}
const existingItem=await cartModel.findOne({user_id,product_id});
if(!existingItem){
  return res.json({success:false,message:"item not fount in the cart"})
}
else{
if(existingItem.quantity>1){
  await cartModel.updateOne(
    { user_id ,product_id},
    { $inc: {quantity: -1 } }
  );
}
else{
  await cartModel.deleteOne({user_id,product_id});
}


}

return res.json({success:true,message:"item removed fro cart"});

}
catch(error){
  res.json({success:false,message:error.message})
}
}

export const getAllitemsFromcart=async(req,res)=>{
try{

    const user_id = req.headers['user_id'];

if(!user_id){
  return res.json({success:false,message:"messsing Details"})
}

const allProducts= await cartModel.find({user_id});
console.log(allProducts);

if(!allProducts){
  return res.json({success:false,message:"no item Found in the Cart"})
}
return res.json({success:true,data:allProducts});

}
catch(error){
  return res.json({success:false,message:error.message})
}
}

export const addAddress= async(req,res)=>{
try{
const{user_id,first_name,last_name,street,city,state,Pin_code,country,email,phone}=req.body;
if(!user_id || !first_name || !last_name || !street || !city || !state || !Pin_code || !country || !email || !phone){
  return res.json({success:false,message:"missing details"});
}
const newAddress= new addressModel({
  user_id,first_name,last_name,street,city,state,Pin_code,country,email,phone
})
await newAddress.save();
return res.json({success:true,message:"Address added Succesfully!"})

}
catch(error){
  return res.json({success:false,message:error.message})
}
}

export const getAddress=async(req,res)=>{
  try{
    const user_id=req.headers["user_id"];
    if(!user_id){
      return res.json({success:false,message:"misssing details"});
    }

    const existingAddress=await addressModel.findOne({user_id});
   
    return res.json({success:true,data:existingAddress});
  }
  catch(error){
    return res.json({success:false,message: error.message})
  }

}

export const getAllproducts=async(req,res)=>{
  try{

const allProducts=await productModel.find({});

return res.json({success:true,data:allProducts});

  }
  catch(error){
return res.json({success:false,message:error.message});
  }
}

export const  getAllProductImages=async(req,res)=>{
  try{

const allProductImages=await imagesModel.find({});

return res.json({success:true,data:allProductImages});

  }
  catch(error){
    return res.json({success:false,message:error.message});
  }
}

export const getCartCount=async(req,res)=>{
  try{

const user_id = req.headers.user_id;

if(!user_id){
  return res.json({success:false,message:"missing Details"});
}
const cartCount = await cartModel.countDocuments({ user_id });

return res.json({success:true,data:cartCount});


  }
  catch(error){
    return res.json({success:false,message:error.message})
  }
}

export const removeFromCart=async(req,res)=>{
  try{
const {user_id,product_id}=req.body;

if(!user_id || !product_id){
  return res.json({success:false,message:"missing Deatils"});
}

await cartModel.deleteOne({user_id,product_id});

return res.json({success:true,message:"Item Removed SuccesFully"});
  }
  catch(error){

return res.json({success:false,message:error.message});

  }
}

export const calculateTotalAmountOFProductsInCart = async (req, res) => {
  try {
    const user_id = req.headers["user_id"];

    if (!user_id) {
      return res.json({ success: false, message: "Missing details" });
    }

    const cartItems = await cartModel.find({ user_id });
    const allProducts = await productModel.find({});

    let totalValue = 0;

    cartItems.forEach((item) => {
      const product = allProducts.find((pro) => pro._id.toString() === item.product_id.toString());

      if (product && product.Offer_price) {
        totalValue += item.quantity * product.Offer_price;
      }
    });

    console.log(totalValue);
    return res.json({ success: true, data: totalValue });

  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const placeOrder=async(req,res)=>{

 try {
    const {
      user_id,
      products,
      total_amount,
      address
    } = req.body;

    if (!user_id || !products || !total_amount || !address) {
      return res.status(400).json({ message: "Missing required fields" });
    }
 
    const order = new orderModel({
      user_id,
      products,
      total_amount,
      address,
    });

    await order.save();

    res.status(201).json({ message: "Order placed", order });
  } catch (err) {
    console.error("Order placement error:", err);
    res.status(500).json({ message: "Server Error", error: err.message });
  }

}

export const getOrders=async(req,res)=>{
const user_id = req.headers["user_id"];

  if (!user_id) {
    return res.status(400).json({ success: false, message: "User ID required" });
  }

  try {
    const orders = await orderModel.find({ user_id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      data: orders,
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
}


 




