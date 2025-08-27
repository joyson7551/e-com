import { useGetOrdersQuery, useUpdateCustomerOrderStatusMutation } from "../../features/cutomer/customerApi";


const Orders = () => {
  const { data, isLoading, isError, refetch } = useGetOrdersQuery();
  const [updateOrderStatus] = useUpdateCustomerOrderStatusMutation();

  if (isLoading) return <p className="text-center">Loading orders...</p>;
  if (isError) return <p className="text-center text-red-500">Failed to fetch orders</p>;


  const orders = data?.data?.filter((o) => o.status !== "cart") || [];
console.log(orders,'orders wil print here')

  const handleStatusChange = async ({ orderId, status: newStatus }) => {
    try {
      await updateOrderStatus({ orderId, status: newStatus }).unwrap();
      refetch(); 
    } catch (err) {
      console.error(err, "Failed to update status");
    }
  };

  const statusColor = {
    confirmed: "bg-green-100 text-green-600",
    cancelled: "bg-red-100 text-red-600",
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">My Orders</h2>
      <p>Total orders:{orders.length }</p>

      {orders.length === 0 ? (
        <p className="text-sm text-gray-600">No confirmed orders found</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o._id}
              className="bg-white shadow-sm rounded p-4 flex items-center gap-4"
            >
            
              <img
                src={o.productId?.images?.[0]}
                alt={o.productId?.title}
                className="w-20 h-20 object-cover rounded"
              />


              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {o.productId?.title}
                </h3>
                <p className="text-sm text-gray-600">Price: ₹{o.productId?.price}</p>
                <p className="text-sm text-gray-600">Qty: {o.quantity}</p>


                <div className="flex items-center gap-4 mt-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${statusColor[o.status]}`}
                  >
                    {o.status}
                  </span>


                  <select
                    value={o.status}
                    onChange={(e) =>
                      handleStatusChange({
                        orderId: o._id,
                        status: e.target.value,
                      })
                    }
                    className="border p-1 rounded text-sm"
                  >
                    <option value="confirmed">Confirm</option>
                    <option value="cancelled">Cancel</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;