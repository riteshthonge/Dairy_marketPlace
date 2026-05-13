import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDb from "./Config/MongoDb.js";
import userRouter from "./Routes/UserRoutes.js";
import sellerRouter from "./Routes/SellersRoutes.js";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// keep your variable (no change)
const allowedApi = ['http://localhost:5173'];

const port = process.env.PORT || 5050;
connectDb();

app.use(express.json());

// ✅ FIX 1: safer CORS handling for array
app.use(cors({
  origin: function (origin, callback) {
   
    if (!origin) return callback(null, true);

    if (allowedApi.includes(origin)) {
      return callback(null, true);
    } else {
      return callback(new Error("CORS not allowed"), false);
    }
  },
  credentials: true
}));

// ✅ FIX 2: handle preflight requests
app.options("*", cors({
  origin: allowedApi,
  credentials: true
}));

app.use(cookieParser());

app.use('/api/user', userRouter);
app.use('/api/seller', sellerRouter);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.listen(port, () =>
  console.log(`app listening on port please check ${port}`)
);