import express from "express";
import {
  alterQuantity,
  confirmCheckout,
  deleteOrders,
  getOrders,
  getUserDetails,
  globalProducts,
  orderProduct,
  updateCustomerOrderStatus,
} from "../controllers/customerControllers.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/products", globalProducts);

router.post("/user/auth/product/:id/order", authMiddleware, orderProduct);

router.post("/user/auth/checkout", authMiddleware, confirmCheckout)

router.get("/user/auth/orders", authMiddleware, getOrders);

router.delete("/user/auth/orders/:id/delete", authMiddleware, deleteOrders);

router.patch("/user/auth/order/:id/alterqnty", authMiddleware, alterQuantity);

// router.patch("/user/auth/order/:id/confirm", authMiddleware, orderConfirmation);

//wrkg
router.patch("/user/auth/order/:orderId/statusupdate", authMiddleware, updateCustomerOrderStatus)

router.get("/user/getuserdetails", authMiddleware, getUserDetails)

export default router;


