import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },quantity: {
      type: Number,
      required: true,
      default: 1,
    },
    status: {
      type: String,
      enum: [
        "cart",
        "confirmed",
        "processing",
        "cancelled",
        "returned",
        "delivered",
      ],
      default: "cart",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["cod", "pending", "paid", "failed"],
      default: "pending",
    },
    shippingAddress: {
      type: String,
    },
    totalAmount: {
      type: Number,
    },
  },
  { timestamps: true }
);

export default mongoose.model("order", orderSchema);
