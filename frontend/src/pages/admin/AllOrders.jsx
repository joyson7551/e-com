import {
  useGetSellerOrdersQuery,
  useUpdateStatusMutation,
} from "../../features/admin/adminApi";

const AllOrders = () => {
  const {
    data: value = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useGetSellerOrdersQuery();
  const [updateStatus] = useUpdateStatusMutation();

  const orders = value.data;
  console.log(orders, "orders");

  const handleStatusChange = async ({ orderId, status: newStatus }) => {
    try {
      await updateStatus({
        orderId,
        status: newStatus,
      }).unwrap();
      refetch();
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const statusColor = {
    processing: "bg-yellow-100 text-yellow-600",
    delivered: "bg-blue-100 text-blue-600",
  };

  if (isLoading) return <div className="p-6">Loading orders...</div>;

  if (isError)
    return (
      <div className="p-6 text-red-500">
        {error?.data?.error || "Failed to load orders"}{" "}
        <button onClick={refetch} className="underline text-blue-600">
          Retry
        </button>
      </div>
    );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">All Orders</h2>
      <p>Number of Order: {orders.length}</p>

      <div className="space-y-4">
        {orders.length ? (
          orders.map((order) => (
            <div
              key={order._id}
              className="bg-white p-4 rounded shadow border flex justify-between items-center"
            >
              <div>
                <div className="font-semibold">{order.customerId.name}</div>
                <div className="text-gray-500 font-bold">
                  Product: {order.productId.title}
                </div>
                <div className="text-gray-500 text-sm">
                  Quantity: {order.quantity || order.uantity || 0}
                </div>
                <div className="text-gray-500 text-sm">
                  Total Amount: ₹{order.totalAmount?.toFixed(2) || "0.00"}
                </div>
                <div className="text-gray-800 text-sm">
                  OrderId: {order._id}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    statusColor[order.status]
                  }`}
                >
                  {order.status}
                </span>
                <select
                  className="border p-1 rounded"
                  defaultValue={order.status}
                  onChange={(e) =>
                    handleStatusChange({
                      status: e.target.value,
                      orderId: order._id,
                    })
                  }
                >
                  <option value="processing">Processing</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500">No orders found.</div>
        )}
      </div>
    </div>
  );
};

export default AllOrders;
