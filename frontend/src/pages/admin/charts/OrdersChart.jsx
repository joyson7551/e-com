import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { useGetSellerOrdersQuery } from "../../../features/admin/adminApi";

const OrdersChart = () => {
  const { data } = useGetSellerOrdersQuery();
  const orders = data?.data || [];

  const grouped = {};
  let totalQuantity = 0;

  orders.forEach((order) => {
    const category = order.productId?.category || "Unknown";
    const qty = order.quantity || 0;
    console.log(qty)
    grouped[category] = (grouped[category] || 0) + qty;
    totalQuantity += qty;
  });

  const chartData = Object.entries(grouped).map(([name, quantity]) => ({
    name,
    quantity,
  }));

  const mostOrderedCategory = chartData.reduce(
    (max, item) => (item.quantity > max.quantity ? item : max),
    chartData[0] || { name: "N/A", quantity: 0 }
  );

  return (
    <div className="bg-white shadow rounded p-6 w-full">
      <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
        Orders by Category
      </h2>

      <div className="flex justify-center items-center overflow-x-auto">
        <BarChart
          width={700}
          height={300}
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="quantity" fill="#4994DF" />
        </BarChart>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 text-center">
        <div className="bg-gray-100 p-4 rounded shadow">
          <p className="text-sm text-gray-500">Most Ordered Category</p>
          <p className="text-lg font-bold">{mostOrderedCategory.name}</p>
        </div>
        <div className="bg-gray-100 p-4 rounded shadow">
          <p className="text-sm text-gray-500">Total Items Ordered</p>
          <p className="text-lg font-bold">{totalQuantity}</p>
        </div>
       
      </div>
    </div>
  );
};

export default OrdersChart;
