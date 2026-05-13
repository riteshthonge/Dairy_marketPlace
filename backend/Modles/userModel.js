import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true },
  },
  { timestamps: true }
);
const productSchema = new mongoose.Schema(
  {
    product_name: { type: String, required: true },
    category: { type: String, required: true },
    status:{ type:String,default:"product"},
    description: {
      type: String, 
      required: true
    },

    Offer_price: { type:Number, required: true },
    mrp_price: { type:Number, required: true },
    stock: { type: Number, required: true },
    seller_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
   
  
  },
  { timestamps: true }
);

const cartSchema =new mongoose.Schema({
 
      product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: { type: Number, required: true, default: 1 },
      
  
    user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },


})

const addressSchema=new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  first_name: { type: String, required: true },
  last_name:{type:String,required:true},
  street:{type:String,required:true},
  city:{type:String,required:true},
  state:{type:String,required:true},
  Pin_code:{type:Number,required:true},
  country:{type:String,required:true},
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },

  
},
{ timestamps: true }
)

const imagesSchema=new mongoose.Schema(
  {
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'product', 
      required: true
    },
    seller_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    image1: { type: String, required: true },
    image2: { type: String, required: true },
    image3: { type: String, required: true },
    image4: { type: String, required: true },

  }
)


const OrderSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    products: [
      {
        product_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
       
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
      
      },
    ],

    total_amount: {
      type: Number,
      required: true,
    },

    address: {
      first_name: String,
      last_name: String,
      street: String,
      city: String,
      state: String,
      country: String,
      Pin_code: String,
      phone: String,
    },

    

    status: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },

    ordered_at: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const userModel = mongoose.models.user || mongoose.model("user", userSchema);
const productModel = mongoose.models.product || mongoose.model("product", productSchema);
const imagesModel=mongoose.models.images || mongoose.model("images",imagesSchema);
const cartModel = mongoose.models.cart || mongoose.model("cart", cartSchema);
const addressModel = mongoose.models.address || mongoose.model("address", addressSchema);
const orderModel = mongoose.models.order || mongoose.model("order", OrderSchema);

export { userModel,productModel,imagesModel,cartModel,addressModel,orderModel}; 