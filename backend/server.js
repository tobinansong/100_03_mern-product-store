import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import Product from './models/product.model.js';
import productRoutes from './routes/product.route.js';

dotenv.config();
const PORT = process.env.PORT || 5001;
const app = express();
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());

app.use("/api/products", productRoutes);


const httpServer = createServer(app);
app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});