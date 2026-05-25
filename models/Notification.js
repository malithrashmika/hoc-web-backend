import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    title:     { type: String, required: true },
    message:   { type: String, required: true },
    audience:  { type: String, enum: ["All Customers", "Specific Customers", "Customer Segment"], default: "All Customers" },
    membershipTier: { type: String, default: "All Tiers" },
    channels:  [{ type: String, enum: ["Push", "Email", "SMS", "In-App"] }],
    schedule:  { type: String, enum: ["Send Now", "Schedule for Later"], default: "Send Now" },
    scheduledAt: { type: Date },
    imageUrl:  { type: String },
    status:    { type: String, enum: ["Sent", "Scheduled", "Failed"], default: "Sent" },
    openRate:  { type: Number, default: 0 },
    clickRate: { type: Number, default: 0 },
    audienceCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);