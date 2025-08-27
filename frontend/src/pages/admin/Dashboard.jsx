import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div>
      <div className="flex justify-evenly">
        <Link to="/seller/orders" className="flex items-center justify-center bg-white rounded-xl h-12 text-gray-600 font-bold text-xl  m-1 p-1 w-3/5">
          <h1>Manage Orders</h1>
        </Link>
        <Link to="/inventory/sellerId"  className="flex items-center justify-center bg-white rounded-xl h-12 text-gray-600 font-bold text-xl  m-1 p-1 w-3/5">
          <p>Inventory</p>
        </Link>
        <Link to="/chart/seller/orders" className="flex items-center justify-center bg-white rounded-xl h-12 text-gray-600 font-bold text-xl  m-1 p-1 w-3/5" >
          <p>Chart</p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
