import { toast } from "react-toastify";
import {
  useAlterQuantityMutation,
  useDeleteOrdersMutation,
  useGetOrdersQuery,
} from "../../features/cutomer/customerApi";
import  { useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { data } = useGetOrdersQuery();
  const [deleteItem] = useDeleteOrdersMutation();
  const [alterQuantity] = useAlterQuantityMutation();
  const [quantityValue, setQuantityValue] = useState({});

  const navigate = useNavigate();

  const allOrders = data?.data || [];
  const orders = allOrders.filter((o) => o.productId && o.status === "cart");
  console.log(orders);
  const handleInputChange = (id, value) => {
    setQuantityValue((prev) => ({
      ...prev,
      [id]: Math.max(1, Number(value)),
    }));
  };

  const handleAlterQuantity = async (orderId, newQuantity) => {
    if (!newQuantity || newQuantity < 1) return;
    try {
      await alterQuantity({ id: orderId, quantity: newQuantity }).unwrap();
      toast.success("Quantity updated successfully", {
        style: { backgroundColor: "#282F4B", color: "#fff" },
      });
    } catch (error) {
      console.error("Failed to update quantity", error);
      toast.error("Failed to update quantity");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteItem(id).unwrap();
      toast.success("Product deleted successfully", {
        style: { backgroundColor: "#282F4B", color: "#fff" },
      });
    } catch (error) {
      console.error("Failed to delete", error);
      toast.error("Failed to delete product");
    }
  };

  const checkoutItems = orders.map((o) => {
    const quantity = quantityValue[o._id] ?? o.quantity;
    console.log(quantity, "quantity will print here");
    const price = o.productId?.price || 0;
    return {
      title: o.productId?.title || " product not found",
      quantity,
      price,
      total: quantity * price,
    };
  });

  const total = checkoutItems.reduce((sum, item) => sum + item.total, 0);
  const finalTotal = total;

  const handleConfirmClick = () => {
    navigate("/checkout", {
      state: {
        checkoutItems,
        total,
        finalTotal,
      },
    });
  };

  return (
    <div className="w-full mx-auto bg-gray-100 p-4 rounded shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Orders Awaiting Confirmation: {orders.length}
      </h2>
      {orders.length === 0 ? (
        <p className="text-gray-600 text-sm">No orders to display</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => {
            const currentQty = quantityValue[o._id] ?? o.quantity;
            return (
              <div
                key={o._id}
                // className="bg-white rounded-sm shadow-md p-4 flex flex-col md:flex-row items-center gap-4"
               className="flex flex-row items-center justify-between gap-4 flex-wrap"

              >
                <img
                  src={o.productId?.images?.[0]}
                  alt={o.productId?.title}
                  // className="w-24 h-24 object-cover rounded"
                className="w-45 h-45 flex-shrink-1"
                />

                <div 
                // className="flex-1 w-full"
                className="flex-1 min-w-[150px]"
                >
                  <p className="text-sm text-gray-500 mb-1">
                    {o.productId?.category}
                  </p>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {o.productId?.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Price: ₹{o.productId?.price}
                  </p>
                  <p>order id:{o._id}</p>
                  <p>product id:{o.productId?._id}</p>
                  <div 
                  className="flex items-center gap-2 mt-3"
                  
                  >
                    <button
                      className="bg-black text-white px-5 py-1 rounded"
                      onClick={() => {
                        const updated = Math.max(1, currentQty - 1);
                        handleInputChange(o._id, updated);
                        handleAlterQuantity(o._id, updated);
                      }}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={currentQty}
                      className="w-12 text-center border rounded py-1"
                      onChange={(e) => {
                        const newVal = Math.max(1, Number(e.target.value));
                        handleInputChange(o._id, newVal);
                        handleAlterQuantity(o._id, newVal);
                      }}
                    />
                    <button
                      className="bg-black text-white px-5 py-1 rounded"
                      onClick={() => {
                        const updated = currentQty + 1;
                        handleInputChange(o._id, updated);
                        handleAlterQuantity(o._id, updated);
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="text-sm bg-gray-300 hover:bg-gray-500 hover:text-white px-3 py-1 rounded mt-2 md:mt-0"
                  onClick={() => handleDelete(o._id)}
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>
      )}

      {orders.length !== 0 ? (
        <div className="bg-white  p-6 mt-4 rounded shadow-md max-w-4xl mx-auto">
          <table className="w-full text-sm text-left border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 border-b text-gray-700 font-semibold">
                  Item
                </th>
                <th className="px-4 py-2 border-b text-gray-700 font-semibold">
                  Qty
                </th>
                <th className="px-4 py-2 border-b text-gray-700 font-semibold">
                  Price
                </th>
                <th className="px-4 py-2 border-b text-gray-700 font-semibold">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {checkoutItems.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b">{item.title}</td>
                  <td className="px-4 py-2 border-b text-center">
                    {item.quantity}
                  </td>
                  <td className="px-4 py-2 border-b text-right">
                    ₹{item.price}
                  </td>
                  <td className="px-4 py-2 border-b text-right font-medium">
                    ₹{item.total}
                  </td>
                </tr>
              ))}
              <tr>
                <td
                  colSpan="3"
                  className="px-4 py-2 font-semibold text-right"
                >
                  Total
                </td>
                <td className="px-4 py-2  text-right font-semibold">
                  ₹{total}
                </td>
              </tr>

              <tr>
                <td colSpan="3" className="px-4 py-2 text-right font-bold">
                  Final Total
                </td>
                <td className="px-4 py-2 text-right font-bold text-green-600">
                  ₹{finalTotal}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="flex justify-center mt-6">
            <button
              onClick={handleConfirmClick}
              className="bg-amber-600 text-white px-6 py-2 rounded hover:bg-amber-700 transition"
            >
              Confirm Order
            </button>
          </div>
        </div>
      ) : (
        " "
      )}
    </div>
  );
};

export default Cart;
