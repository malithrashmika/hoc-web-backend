import asyncHandler from "../utils/asyncHandler.js";
import { validateCoupon } from "../validators/couponValidator.js";
import {
  getCouponsWithFilters,
  getCouponStats,
  getCouponById,
  createCoupon,
  updateCoupon,
  deleteCoupon,
} from "../services/couponService.js";

export const getCoupons = asyncHandler(async (req, res) => {
  const { status, type, startDate, endDate, page = 1, limit = 4 } = req.query;
  const result = await getCouponsWithFilters({
    status, type, startDate, endDate,
    page: Number(page), limit: Number(limit),
  });
  res.json({ success: true, ...result, page: Number(page) });
});

export const getStats = asyncHandler(async (req, res) => {
  const stats = await getCouponStats();
  res.json({ success: true, stats });
});

export const getSingleCoupon = asyncHandler(async (req, res) => {
  const coupon = await getCouponById(req.params.id);
  if (!coupon) return res.status(404).json({ success: false, message: "Coupon not found" });
  res.json({ success: true, coupon });
});

export const addCoupon = asyncHandler(async (req, res) => {
  const error = validateCoupon(req.body);
  if (error) return res.status(400).json({ success: false, message: error });
  const coupon = await createCoupon(req.body);
  res.status(201).json({ success: true, coupon });
});

export const editCoupon = asyncHandler(async (req, res) => {
  const error = validateCoupon(req.body);
  if (error) return res.status(400).json({ success: false, message: error });
  const coupon = await updateCoupon(req.params.id, req.body);
  if (!coupon) return res.status(404).json({ success: false, message: "Coupon not found" });
  res.json({ success: true, coupon });
});

export const removeCoupon = asyncHandler(async (req, res) => {
  const coupon = await deleteCoupon(req.params.id);
  if (!coupon) return res.status(404).json({ success: false, message: "Coupon not found" });
  res.json({ success: true, message: "Coupon deleted" });
});