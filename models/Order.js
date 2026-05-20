import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    customer: {
      name:  { type: String, required: true },
      email: { type: String, required: true },
    },
    itemCount: { type: Number, required: true },
    total:     { type: Number, required: true },
    payment: {
      method: { type: String },
      last4:  { type: String },
    },
    status: {
      type:    String,
      enum:    ["PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"],
      default: "PROCESSING",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);