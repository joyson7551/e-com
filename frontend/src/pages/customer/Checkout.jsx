import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  useConfirmCheckoutMutation,
  useGetUserDetailsQuery,
} from "../../features/cutomer/customerApi";

const Checkout = () => {
  const { state } = useLocation();
  const { checkoutItems, total, finalTotal } = state || {};
  const navigate = useNavigate();
  const [confirmOrders] = useConfirmCheckoutMutation();
  const { data } = useGetUserDetailsQuery();

  const user = data?.data || [];
  console.log(user);

  const [addressOption, setAddressOption] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const handlePlaceOrder = async () => {
    const selectedAddress =
      addressOption === "new" ? newAddress.trim() : addressOption;

    if (!selectedAddress) {
      toast.warn("Please provide a valid address");
      return;
    }

    try {
      await confirmOrders({ address: selectedAddress }).unwrap();
      toast.success("Order placed successfully");
      navigate("/orders");
    } catch (error) {
      toast.error("Failed to place order");
      console.error("Place order error:", error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow-md mt-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Checkout Summary
      </h2>
      
      <div className="mb-4">
        <label className="font-semibold">Choose Shipping Address:</label>
        <div className="mt-2 space-y-2">
          {user?.address?.length > 0 &&
            user.address.map((addr, index) => (
              <label key={index} className="flex items-center gap-2">
                <input
                  type="radio"
                  value={addr}
                  checked={addressOption === addr}
                  onChange={(e) => setAddressOption(e.target.value)}
                />
                <span className="text-sm">
                  Use: <span className="text-gray-600">{addr}</span>
                </span>
              </label>
            ))}
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="new"
              checked={addressOption === "new"}
              onChange={() => setAddressOption("new")}
            />
            <span className="text-sm">Enter New Address</span>
          </label>
        </div>

        {addressOption === "new" && (
          <textarea
            rows={3}
            className="w-full border rounded px-3 py-2 mt-2 text-sm"
            placeholder="Enter your new shipping address"
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
          />
        )}
      </div>


      <div className="mb-6">
        <label className="font-semibold">Select Payment Method:</label>
        <div className="mt-2 space-y-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span className="text-sm">Cash on Delivery (COD)</span>
          </label>
          <label className="flex items-center gap-2 opacity-50 cursor-not-allowed">
            <input type="radio" value="online" disabled />
            <span className="text-sm">Online Payment (Under Maintenance)</span>
          </label>
        </div>
      </div>


      <ul className="mb-4 space-y-2 text-sm">
        {checkoutItems?.map((item, index) => (
          <li key={index} className="flex justify-between">
            <span>
              {item.title} × {item.quantity}
            </span>
            <span>₹{item.total}</span>
          </li>
        ))}
      </ul>
      
      <div className="border-t pt-4 text-right space-y-1 text-sm">
        <p>Total: ₹{total}</p>
        <p className="font-bold text-green-600">Final Total: ₹{finalTotal}</p>
      </div>
      
      <div className="flex justify-center mt-6">
        <button
          onClick={handlePlaceOrder}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;
