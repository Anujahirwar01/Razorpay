import express from 'express';
const router = express.Router();
import { checkOut, paymentVerification, getRazorpayKey } from '../controllers/paymentController.js';

router.route('/checkout').post(checkOut);
router.route('/paymentverification').post(paymentVerification);
router.route('/getkey').get(getRazorpayKey);

export default router;