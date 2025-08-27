import express from "express";
import { addProduct,  
deleteProduct,  
getAllproducts, 
getOrdersByProduct, 
getProductById, 
getProductsPagination, 
getSellerOrders, 
updateOrderStatus, 
// searchItem, 
updateProduct, 
uploadProductImages } from "../controllers/adminControllers.js";
import authMiddlware from "../middlewares/authMiddleware.js";
import upload from "../middlewares/multer.js";


const router = express.Router();

//working routes
// router.post("/addproduct", authMiddlware, addProduct);
router.post("/addproduct", authMiddlware,upload.array("image", 3), addProduct);
//image upload, multiple image
router.patch("/product/:id/uploadimage", authMiddlware,upload.array("image", 10), uploadProductImages);

router.get("/products", authMiddlware, getAllproducts);

router.get("/products/paginate", getProductsPagination);
router.get("/products/:id", authMiddlware, getProductById);

// router.patch("/product/:id/update", authMiddlware, updateProduct)
router.patch("/product/:id/update", authMiddlware, upload.array("images"), updateProduct);

// router.get("/product/search",searchItem)

router.delete("/product/:id/delete", authMiddlware, deleteProduct)
// wrkng
router.patch("/order/:orderId/statusupdate", authMiddlware, updateOrderStatus)

router.get("/orders/:productId", authMiddlware, getOrdersByProduct)

router.get("/orders", authMiddlware, getSellerOrders)



export default router