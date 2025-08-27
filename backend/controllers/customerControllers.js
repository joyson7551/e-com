import User from "../models/userSchema.js";
import Product from "../models/productSchema.js";
import Order from "../models/orders.js";
import mongoose from "mongoose";

export const globalProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json({
      success: true,
      message: "products fetched..",
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.log(error, "error fetching global products");

    return res.json({
      success: false,
      message: "error fetching global products",
    });
  }
};

export const orderProduct = async (req, res) => {
  const customerId = req.user.id;
  console.log(customerId, "customerId will print here");

  const { id: productId } = req.params;
  console.log(productId, "productId will print here..");

  const { quantity, status } = req.body;
  try {
    const product = await Product.findById(productId);
    const sellerId = product.sellerId;
    console.log(sellerId);

    const newOrder = new Order({
      productId,
      sellerId,
      quantity,
      customerId,
      status,
      date: Date.now(),
    });

    await newOrder.save();

    res.json({
      success: true,
      message: "Order Placed..",
      data: newOrder,
    });
  } catch (error) {
    console.log(error, "order failed..");
    return res.json({
      success: false,
      message: "order failed..",
    });
  }
};

//get all orders
export const getOrders = async (req, res) => {
  const customerId = req.user.id;
  console.log(customerId, "customerId will print here");

  if (!customerId) {
    return res.json({
      success: false,
      message: "customerId not found..",
    });
  }

  try {
    const orders = await Order.find({ customerId })
      .populate("productId")
      .populate("sellerId")
      .sort({ createdAt: -1 });
    console.log(orders, "orders will print here");

    res.json({
      success: true,
      message: "successfully fetched orders",
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    console.log(error, "Failed to fetch the orders");
    return res.json({
      success: false,
      message: "Failed to fetch orders..",
    });
  }
};

export const alterQuantity = async (req, res) => {
  const customerId = req.user.id;
  const { id: orderId } = req.params;
  const { quantity } = req.body;

  if (!customerId || !orderId || !quantity || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: "Missing or invalid input",
    });
  }

  try {
    const order = await Order.findOne({ _id: orderId, customerId });

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found or unauthorized access",
      });
    }

    order.quantity = quantity;
    await order.save();

    return res.json({
      success: true,
      message: "Quantity updated successfully",
      data: order,
    });
  } catch (error) {
    console.error("Failed to alter quantity:", error.message);
    return res.json({
      success: false,
      message: `Failed to alter quantity`,
      error: error.message,
    });
  }
};


// confirmcheckout 
// export const confirmCheckout = async (req, res) => {
//   const customerId = req.user.id;
//   const { address: newAddress } = req.body;

//   try {
//     const user = await User.findById(customerId);
//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }



//     let shippingAddress;

//     if (!newAddress && user.address?.length > 0) {
//       shippingAddress = user.address[0];
//     } else if (newAddress) {
//       if (typeof newAddress !== "string") {
//         return res.status(400).json({
//           success: false,
//           message: "Address must be a string",
//         });
//       }

//       user.address.push(newAddress);
//       await user.save();
//       shippingAddress = newAddress;
//     } else {
//       return res.status(400).json({
//         success: false,
//         message: "No shipping address provided",
//         existingAddresses: user.address || [],
//       });
//     }

//     const cartOrders = await Order.find({
//       customerId,
//       status: "cart",
//     }).populate("productId");

//     if (cartOrders.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "Cart is empty",
//       });
//     }

//     const validOrders = cartOrders.filter((order) => order.productId);
//     if (validOrders.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "No valid products in cart",
//       });
//     }

//     for (const order of validOrders) {
//       const product = order.productId;
//       if (product.stock < order.quantity) {
//         return res.status(400).json({
//           success: false,
//           message: `Insufficient stock for "${product.title}" (Available: ${product.stock})`,
//         });
//       }
//     }

//     let totalAmount = 0;
//     const updatedOrders = [];

//     for (const order of validOrders) {
//       const product = order.productId;
//       const subtotal = product.price * order.quantity;

//       product.stock -= order.quantity;
//       await product.save();

//       order.status = "confirmed";
//       order.paymentStatus = "cod";
//       order.shippingAddress = shippingAddress;
//       order.totalAmount = subtotal;
//       await order.save();

//       totalAmount += subtotal;
//       updatedOrders.push(order);
//     }

//     return res.json({
//       success: true,
//       message: "Checkout successful",
//       usedAddress: shippingAddress,
//       userAddresses: user.address,
//       totalAmount,
//       orderCount: updatedOrders.length,
//       orders: updatedOrders.map((o) => ({
//         product: o.productId.title,
//         quantity: o.quantity,
//         subtotal: o.totalAmount,
//       })),
//     });
//   } catch (error) {
//     console.error("Checkout error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Checkout failed",
//     });
//   }
// };

export const confirmCheckout = async (req, res) => {
  const customerId = req.user.id;
  const { address: newAddress } = req.body;

  try {
    const user = await User.findById(customerId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    let shippingAddress;

    if (!newAddress && user.address?.length > 0) {
      shippingAddress = user.address[0]; // use first saved address
    } else if (newAddress) {
      if (typeof newAddress !== "string") {
        return res.status(400).json({
          success: false,
          message: "Address must be a string",
        });
      }

      const normalizedNew = newAddress.trim().toLowerCase();
      const alreadyExists = user.address.some(
        (addr) => addr.trim().toLowerCase() === normalizedNew
      );

      if (!alreadyExists) {
        user.address.push(newAddress.trim());
        await user.save();
      }

      shippingAddress = newAddress.trim();
    } else {
      return res.status(400).json({
        success: false,
        message: "No shipping address provided",
        existingAddresses: user.address || [],
      });
    }

    const cartOrders = await Order.find({
      customerId,
      status: "cart",
    }).populate("productId");

    if (cartOrders.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Cart is empty",
      });
    }

    const validOrders = cartOrders.filter((order) => order.productId);
    if (validOrders.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No valid products in cart",
      });
    }

    for (const order of validOrders) {
      const product = order.productId;
      if (product.stock < order.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${product.title}" (Available: ${product.stock})`,
        });
      }
    }

    let totalAmount = 0;
    const updatedOrders = [];

    for (const order of validOrders) {
      const product = order.productId;
      const subtotal = product.price * order.quantity;

      product.stock -= order.quantity;
      await product.save();

      order.status = "confirmed";
      order.paymentStatus = "cod";
      order.shippingAddress = shippingAddress;
      order.totalAmount = subtotal;
      await order.save();

      totalAmount += subtotal;
      updatedOrders.push(order);
    }

    return res.json({
      success: true,
      message: "Checkout successful",
      usedAddress: shippingAddress,
      userAddresses: user.address,
      totalAmount,
      orderCount: updatedOrders.length,
      orders: updatedOrders.map((o) => ({
        product: o.productId.title,
        quantity: o.quantity,
        subtotal: o.totalAmount,
      })),
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return res.status(500).json({
      success: false,
      message: "Checkout failed",
    });
  }
};




//delete order
export const deleteOrders = async (req, res) => {
  const customerId = req.user.id;
  // console.log(customerId, "customerId will print here");
  const { id: orderId } = req.params;
  // console.log(orderId, "orderId will print here");

  if (!customerId) {
    return res.json({
      success: false,
      message: "customerId not found..",
    });
  }
  if (!orderId) {
    return res.json({
      success: false,
      message: "orderId not found or already removed..",
    });
  }
  try {
    const orderToDelete = await Order.findByIdAndDelete({ _id: orderId });

    res.json({
      success: true,
      message: "successfully deleted order",
      data: orderToDelete,
    });
  } catch (error) {
    console.log(error, "Failed to delete the order");
    return res.json({
      success: false,
      message: "Failed to delete the order",
    });
  }
};

export const updateCustomerOrderStatus = async (req, res) => {
  const { status } = req.body;
  const customerId = req.user.id;
  const { orderId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(customerId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid customer ID format",
    });
  }

  try {
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    const user = await User.findById(customerId);
    if (!user || user.role !== "customer") {
      return res.status(403).json({
        success: false,
        message: "Only user can update customer status",
      });
    }

    const validStatuses = ["confirmed", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values are: ${validStatuses.join(
          ", "
        )}`,
      });
    }

    order.status = status;
    await order.save();

    res.status(200).json({
      success: true,
      message: `Customer order status updated to "${status}" successfully`,
      data: status,
    });
  } catch (error) {
    console.error("Error updating customer status:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to update customer status",
      error: error.message,
    });
  }
};

export const getUserDetails = async (req, res) => {
  try {
    const user = req.user.id;

    const isUser = await User.findById(user);

    if (!isUser) {
      return res.json({
        success: false,
        message: "USer not found...",
      });
    }

    res.json({
      success: true,
      message: "User details fetched..",
      data: isUser,
    });
  } catch (error) {
    console.error(error.message, "Failed to get the user details");
    return res.json({
      success: false,
      message: "failed to get user details...",
    });
  }
};
