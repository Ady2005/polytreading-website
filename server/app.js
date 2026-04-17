import './config.js'; 
import express from 'express';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import cors from 'cors';
import { fileURLToPath } from 'url';
import path from 'path';
import authRoutes from './routes/authRoutes.js';
import orderRoutes from './routes/orderRoutes.js'
import userRoutes from './routes/userRoutes.js'

const app = express();


app.use(cors({
  origin:'http://localhost:5173',
  credentials:true
}))

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));
app.use(express.json());
app.use(cookieParser());

app.use('/auth', authRoutes);
app.use('/user',userRoutes)
app.use('/order',orderRoutes)



app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});