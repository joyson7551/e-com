import User from "../models/userSchema.js";
import Product from "../models/productSchema.js";
import cloudinary from "../config/cloudinary.js";
import Order from "../models/orders.js";
import mongoose from "mongoose";


export const addProduct = async (req, res) => {
  const { title, description, category, price, stock, tags } = req.body;
  const userId = req.user.id;

  if (!title || !description || !category || !price || !stock) {
    return res.json({
      success: false,
      message: "All fields are required!",
    });
  }

  const user = await User.findById(userId);
  if (!user || user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Only admin can add products",
    });
  }

  const newProduct = new Product({
    title,
    description,
    category,
    price,
    stock,
    tags,
    sellerId: userId,
    images: [],
  });

  await newProduct.save();

  let imageUrls = [];
  if (req.files && req.files.length > 0) {
    try {
      const uploadPromises = req.files.map(file => {
        return new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream(
            { folder: "product_images" },
            (error, result) => {
              if (error) reject(error);
              else resolve(result.secure_url);
            }
          ).end(file.buffer);
        });
      });

      imageUrls = await Promise.all(uploadPromises);

      newProduct.images.push(...imageUrls);
      await newProduct.save();
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Image upload failed",
        error: err.message,
      });
    }
  }

  res.status(201).json({
    success: true,
    message: "Product Created",
    data: newProduct,
  });
};

//get all product
export const getAllproducts = async (req, res) => {
  const sellerId = req.user.id;
  try {
  const products = await Product.find({ sellerId }).sort({createdAt:-1});
  console.log(products);
    res.json({
      success: true,
      message: "products fetched",
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error(error.message);
  }
};


export const getProductsPagination = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 4;

  try {
    const totalCount = await Product.countDocuments(); 

    const products = await Product.find({})
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      count: products.length,
      totalPages: Math.ceil(totalCount / limit),
      currentPage: page,
      limit,
      data: products,
    });
  } catch (error) {
    console.error("Pagination error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};


//get product by id
export const getProductById = async (req, res) => {
  const { id: productId } = req.params;
  const userId = req.user.id;
  console.log(productId, userId, "productId,userId printed");

  const user = await User.findById(userId);
  console.log(user, "<--user = await User.findOne(userId);");

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }
  if (user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Only admin can add products",
    });
  }

  try {
    const product = await Product.findById(productId);
    console.log(product);
    res.json({
      success: true,
      message: "got the requested product",
      data: product,
    });
  } catch (error) {
    console.log(error.message);
    return res.json({
      success: false,
      message: "failed to fetch the requested product",
    });
  }
};


export const updateProduct = async (req, res) => {
  const { id: productId } = req.params;
  const { title, description, category, price, stock, tags } = req.body;
  const userId = req.user.id;

  try {
    const user = await User.findById(userId);
    if (!user || user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update products",
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (title) product.title = title;
    if (description) product.description = description;
    if (category) product.category = category;
    if (price) product.price = price;
    if (stock) product.stock = stock;
    if (tags) product.tags = tags;

    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      const uploadPromises = req.files.map((file) => {
        return new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream(
            { folder: "product_images" },
            (error, result) => {
              if (error) reject(error);
              else resolve(result.secure_url);
            }
          ).end(file.buffer);
        });
      });

      imageUrls = await Promise.all(uploadPromises);

      product.images.push(...imageUrls);
    }

    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    console.error("Update error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to update product",
      error: error.message,
    });
  }
};


//delete products
export const deleteProduct = async (req, res) => {
  const { id: productId } = req.params;
  const userId = req.user.id;
  console.log(userId, "<---userId = req.user._id");

  const user = await User.findById(userId);
  console.log(user, "<--user = await User.findOne(userId);");

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }
  if (user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Only admin can add products",
    });
  }

  // const product = await Product.findById(productId);
  // console.log(product,"product")

  try {
    const isProductAvailable = await Product.findById(productId);

    if (!isProductAvailable) {
      return res.json({
        success: false,
        message: "product not found or already removed",
      });
    }

    const deletedproduct = await Product.findByIdAndDelete(productId);

    res.json({
      success: true,
      message: `Deleted the product ${productId}`,
      data: deletedproduct,
    });
  } catch (error) {
    console.error(error.message);
    return res.status(201).json({
      success: true,
      message: "Product deletion failed..",
    });
  }
};

//add photos


// export const uploadImage = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: "No image uploaded" });
//     }

//     const result = await cloudinary.uploader.upload_stream(
//       { folder: "product_images" }, // Optional folder
//       (error, result) => {
//         if (error) {
//           return res.status(500).json({ success: false, message: "Upload failed", error });
//         }
//         return res.status(200).json({ success: true, url: result.secure_url });
//       }
//     ).end(req.file.buffer);
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Unexpected error", error: err.message });
//   }
// };


// ==========
//upload single image
// export const uploadProductImage = async (req, res) => {
//   const { id } = req.params;
//   console.log(id,"<---productId")

//   if (!req.file || req.files.length === 0) {
//     return res.status(400).json({
//       success: false,
//       message: "No image file provided",
//     });
//   }

//   try {
//     cloudinary.uploader.upload_stream(
//       { folder: "product_images" },
//       async (error, result) => {
//         if (error) {
//           return res.status(500).json({
//             success: false,
//             message: "Cloudinary upload failed",
//             error,
//           });
//         }

//         // Add image URL to product's images array
//         const updatedProduct = await Product.findByIdAndUpdate(
//           id,
//           { $push: { images: result.secure_url } },
//           { new: true }
//         );

//         if (!updatedProduct) {
//           return res.status(404).json({
//             success: false,
//             message: "Product not found",
//           });
//         }

//         res.status(200).json({
//           success: true,
//           message: "Image added to product",
//           imageUrl: result.secure_url,
//           product: updatedProduct,
//         });
//       }
//     ).end(req.file.buffer);
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: "Unexpected error",
//       error: err.message,
//     });
//   }
// };


//=============================
export const uploadProductImages = async (req, res) => {
  const { id } = req.params;

  if (!req.files || req.files.length === 0) {
    return res.status(400).json({
      success: false,
      message: "No image files provided",
    });
  }

  try {
    const uploadPromises = req.files.map(file => {
      return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: "product_images" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result.secure_url);
          }
        ).end(file.buffer);
      });
    });

    const imageUrls = await Promise.all(uploadPromises);

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $push: { images: { $each: imageUrls } } },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Images added to product",
      imageUrls,
      product: updatedProduct,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Unexpected error",
      error: err.message,
    });
  }
};

export const updateOrderStatus = async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;
  const sellerId = req.user.id;

  if (!mongoose.Types.ObjectId.isValid(orderId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid order ID format",
    });
  }

  try {
    const order = await Order.findOne({ _id: orderId, sellerId });
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found or does not belong to the seller",
      });
    }

    const validStatuses = [
      "confirmed",
      "processing",
      "cancelled",
      "returned",
      "delivered",
    ];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    order.status = status;
    await order.save();

    res.json({
      success: true,
      message: "Order status updated successfully",
       order,
    });
  } catch (error) {
    console.error("Error updating order status:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to update order status",
      error: error.message,
    });
  }
};


export const getOrdersByProduct = async (req, res) => {
  const { productId } = req.params;
  const sellerId = req.user.id;

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID format",
    });
  }

  try {
    const product = await Product.findOne({ _id: productId, sellerId });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found or does not belong to the seller",
      });
    }

    const orders = await Order.find({ productId })
      .populate("customerId", "name email")
      .sort({ date: -1 }); 

    if (!orders || orders.length === 0) {
      return res.json({
        success: true,
        message: "No orders found for this product",
      });
    }

    res.json({
      success: true,
      message: "Orders fetched successfully",
       count:orders.length,
       data:orders,
    });
  } catch (error) {
    console.error("Error fetching orders by product:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

//wrkg
export const getSellerOrders = async (req, res) => {
  const sellerId = req.user.id;

  if (!mongoose.Types.ObjectId.isValid(sellerId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid seller ID format",
    });
  }

  try {
    const orders = await Order.find({ sellerId })
      .populate("customerId", "name email")
      .populate("productId", "title price category status")
      .sort({ date: -1 });

    if (!orders || orders.length === 0) {
      return res.json({
        success: true,
        message: "No orders found for this seller",
      });
    }

    res.json({
      success: true,
      message: "Orders fetched successfully",
       count:orders.length,
       data:orders
    });
  } catch (error) {
    console.error("Error fetching seller orders:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};