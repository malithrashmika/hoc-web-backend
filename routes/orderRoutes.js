import express from "express";
import { getOrders, getOrderStats, updateOrderStatus } from "../controllers/orderController.js";

const router = express.Router();

router.get("/stats",        getOrderStats);
router.get("/",             getOrders);
router.patch("/:id/status", updateOrderStatus);

export default router;