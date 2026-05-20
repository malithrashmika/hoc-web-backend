import Coupon from "../models/Coupon.js";

export const getCouponsWithFilters = async ({ status, type, startDate, endDate, page, limit }) => {
  const filter = {};

  if (status && status !== "All")   filter.status = status;
  if (type   && type   !== "All")   filter.discountType = type;
  if (startDate && endDate) {
    filter.startDate = { $gte: new Date(startDate) };
    filter.endDate   = { $lte: new Date(endDate) };
  }

  const total   = await Coupon.countDocuments(filter);
  const coupons = await Coupon.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  return { coupons, total, totalPages: Math.ceil(total / limit) };
};

export const getCouponStats = async () => {
  const now = new Date();
  const [totalActive, totalExpired, totalRedemptions, lastRedeemed] = await Promise.all([
    Coupon.countDocuments({ status: "Active" }),
    Coupon.countDocuments({ status: "Expired" }),
    Coupon.aggregate([{ $group: { _id: null, total: { $sum: "$redemptions" } } }]),
    Coupon.findOne({ redemptions: { $gt: 0 } }).sort({ updatedAt: -1 }).select("updatedAt"),
  ]);

  return {
    totalActive,
    totalExpired,
    totalRedemptions: totalRedemptions[0]?.total ?? 0,
    lastRedeemed:     lastRedeemed?.updatedAt ?? null,
  };
};

export const getCouponById = async (id) => Coupon.findById(id);

export const createCoupon = async (data) => Coupon.create(data);

export const updateCoupon = async (id, data) =>
  Coupon.findByIdAndUpdate(id, data, { new: true, runValidators: true });

export const deleteCoupon = async (id) => Coupon.findByIdAndDelete(id);