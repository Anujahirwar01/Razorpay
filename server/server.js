import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import Razorpay from 'razorpay';
import paymentRoute from './routes/paymentRoute.js';
import cors from 'cors';
import { connectDB } from './db/db.js';

const app = express();

connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(cors());

export const instance = new Razorpay({
    key_id: process.env.RAZORPAY_API,
    key_secret: process.env.RAZORPAY_SECRET,
});

app.use('/api', paymentRoute);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});