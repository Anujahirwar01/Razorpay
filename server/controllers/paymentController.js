import { instance } from "../server.js";
import crypto from "crypto";
import { Payment } from "../models/paymentModel.js";

export const checkOut = async (req, res) => {
    try {
        console.log('Checkout request received:', req.body);
        const options = {
            amount: Number(req.body.amount * 100),  // Amount is in currency subunits. 
            currency: "INR",
        };
        console.log('Creating order with options:', options);
        const order = await instance.orders.create(options);
        console.log('Order created successfully:', order);
        res.status(200).json({
            success: true,
            order
        });
    } catch (error) {
        console.error('Order creation error:', error);
        res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message
        });
    }
}

export const paymentVerification = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_SECRET)
            .update(body.toString())
            .digest("hex");

        const isAuthentic = expectedSignature === razorpay_signature;

        if (isAuthentic) {
            await Payment.create({
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature
            });
            res.redirect(`http://localhost:5173/paymentsuccess?reference=${razorpay_payment_id}`);
        } else {
            res.status(400).json({
                success: false,
                message: "Payment verification failed"
            });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

export const getRazorpayKey = async (req, res) => {
    res.status(200).json({
        success: true,
        key: process.env.RAZORPAY_API
    });
}
