import express from "express";

import { orderModel, productModel } from "../Modles/userModel.js";
import { imagesModel } from "../Modles/userModel.js";
import multer from "multer";
import {
  acceptOrder,
  cancleOrder,
  getAllproducts,
  getAllProdutsImages,
  getOrderList,
  removeProduct,
  updateOfferPriceOfProduct,
} from "../Controller/sellerController.js";

const sellerRouter = express.Router();

sellerRouter.get("/get-all-products", getAllproducts);
sellerRouter.get("/get-order-List", getOrderList);

sellerRouter.get("/get-all-products-images", getAllProdutsImages);

sellerRouter.post("/update-price", updateOfferPriceOfProduct);
sellerRouter.post("/remove-product", removeProduct);
sellerRouter.post("/cancle-order", cancleOrder);
sellerRouter.post("/accept-order", acceptOrder);



const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const productName = req.body.product_name;
    cb(null, `${productName}-image1-${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

sellerRouter.post(
  "/add-product",
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const {
        product_name,
        category,
        mrp_price,
        Offer_price,
        description,
        status,
        seller_id,
        stock,
      } = req.body;

      if (
        !product_name ||
        !category ||
        !mrp_price ||
        !Offer_price ||
        !description ||
        !stock
      ) {
        return res
          .status(422)
          .json({ success: false, message: "Missing details" });
      }

      const existingProduct = await productModel.findOne({
        seller_id,
        product_name,
      });
      if (existingProduct) {
        return res.json({ success: false, message: "product already exists!" });
      }

      const newProduct = new productModel({
        product_name,
        category,
        mrp_price,
        Offer_price,
        description,
        seller_id,
        status,
        stock,
      });
      const savedProduct = await newProduct.save();

      const imagePaths = {
        product_id: savedProduct._id,
        seller_id: savedProduct.seller_id,
        image1: req.files.image1
          ? `uploads/${req.files.image1[0].filename}`
          : null,
        image2: req.files.image2
          ? `uploads/${req.files.image2[0].filename}`
          : null,
        image3: req.files.image3
          ? `uploads/${req.files.image3[0].filename}`
          : null,
        image4: req.files.image4
          ? `uploads/${req.files.image4[0].filename}`
          : null,
      };

      const newImages = new imagesModel(imagePaths);
      await newImages.save();

      return res.json({
        success: true,
        message: "Product and images saved successfully",
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }
);


export default sellerRouter;
