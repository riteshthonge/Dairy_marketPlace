import axios from "axios";
import {
  addressModel,
  cartModel,
  imagesModel,
  orderModel,
  productModel,
  userModel,
} from "../Modles/userModel.js";


export const getAllproducts=async(req,res)=>{
try{
    const seller_id = req.headers['seller_id'];


    if(!seller_id){
        return res.json({success:false,mnessage:"missing deatils"})
    }

    const products=await productModel.find({seller_id});

    return res.json({success:true,data:products});
}
catch(error){
    return res.json({success:false,message:error.message})
}
};

export const getAllProdutsImages = async (req, res) => {
    try {
      const seller_id = req.headers['seller_id'];
      if(!seller_id){
        return res.json({success:false,mnessage:"missing deatils"})
    }


      const images = await imagesModel.find({seller_id});
      return res.json({ success: true, data: images });
    } catch (error) {
      return res.json({ success: false, message: error.message });
    }
  };


 export const updateOfferPriceOfProduct = async (req, res) => {
  try {
    const { product_id, newOfferPrice, seller_id, newMrpPrice,newStock } = req.body;

    if (!product_id || !newOfferPrice || !seller_id || !newMrpPrice || !newStock) {
      return res.status(400).json({
        success: false,
        message: "Missing required details: product_id, seller_id, newOfferPrice, or newMrpPrice",
      });
    }

    const newProduct = await productModel.findOneAndUpdate(
      {_id: product_id, seller_id },
      { $set: { Offer_price: newOfferPrice, mrp_price: newMrpPrice ,stock :newStock} },
      { new: true }
    );

    if (!newProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found or not associated with the seller",
      });
    }

    return res.json({
      success: true,
      message: `MRP price is set to ${newMrpPrice} and Offer price is set to ${newOfferPrice}`,
      product: newProduct
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const removeProduct=async(req,res)=>{
  try{

const{product_id}=req.body;

if(!product_id){
  return res.json({success:false,message:"missing deatils"})
}

else{

await productModel.deleteOne({_id:product_id});
return res.json({success:true,message:" Product removed Successfully !!"});


}
  }
  catch(error){
   return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}


export const getOrderList= async(req,res)=>{
  try{
  console.log("hi")
    const orderList=await orderModel.find({});

    return res.json({success:true,data:orderList})

  }
  catch(error){
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

export const cancleOrder=async(req,res)=>{
const {order_id}=req.body
console.log(order_id);

if(!order_id){
  return res.json({success:false,message:"missing Details"});
}
  try{

await orderModel.findByIdAndUpdate(
  order_id,
  { $set: { status: 'Cancelled' } },
  { new: true }
);

return res.json({success:true,message:"order Canclled !!"});


  }
  catch(error){
return res.status(500).json({ success: false, message: error.message });
  }
}

export const acceptOrder=async(req,res)=>{
const {order_id}=req.body;

if(!order_id){
  return res.json({success:false,message:"missing Details"});
}

  try{
await orderModel.findByIdAndUpdate(
  order_id,
  { $set: { status: 'Processing' } },
  { new: true }
);

return res.json({success:true,message:"order accepted"});
  }
  catch(error){

  }
}

