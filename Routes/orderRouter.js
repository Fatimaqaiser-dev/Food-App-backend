import express from "express";
import authMiddleware from "../Middleware/auth.js";
import { placeOrder, getAllOrders,   updateOrderStatus, cancelOrder, viewMyOrders   } from "../Controllers/orderController.js";

const router = express.Router();


router.post("/place-order", authMiddleware, placeOrder);
router.get("/getorder", getAllOrders);

router.patch("/status/:id", updateOrderStatus);
router.put("/cancel/:id", authMiddleware, cancelOrder);
router.get("/my-orders", authMiddleware, viewMyOrders);
export default router;

