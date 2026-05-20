import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    couponCode:    { type: String, required: true, unique: true, uppercase: true, trim: true },
    campaignName:  { type: String, required: true, trim: true },
    discountType:  { type: String, required: true, enum: ["Fixed Amount", "Percentage", "Free Product"] },
    discountValue: { type: Number, default: 0 },
    minPurchase:   { type: Number, default: 0 },
    maxDiscount:   { type: Number, default: 0 },
    usageLimit:    { type: Number, default: 0 },
    startDate:     { type: Date, required: true },
    endDate:       { type: Date, required: true },
    redemptionLimitPerUser: { type: Number, default: 1 },
    applicableProducts:     { type: String, default: "All Products" },
    status:        { type: String, enum: ["Active", "Inactive", "Expired", "Pending"], default: "Active" },
    redemptions:   { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Coupon", couponSchema);