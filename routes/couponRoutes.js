import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getCoupons,
  getStats,
  getSingleCoupon,
  addCoupon,
  editCoupon,
  removeCoupon,
} from "../controllers/couponController.js";

const router = express.Router();

router.get("/stats",  protect, getStats);
router.get("/",       protect, getCoupons);
router.get("/:id",    protect, getSingleCoupon);
router.post("/",      protect, addCoupon);
router.put("/:id",    protect, editCoupon);
router.delete("/:id", protect, removeCoupon);

export default router;