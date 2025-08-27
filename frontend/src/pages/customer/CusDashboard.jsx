import React from "react";
import { Link } from "react-router-dom";

const CusDashboard = () => {
  return (
    <div>
      <div className="flex justify-evenly">
        <Link to="/profile" className="flex items-center justify-center bg-white rounded-xl h-12 text-gray-600 font-bold text-xl  m-1 p-1 w-3/5">
          <p>WishList</p>
        </Link>
        <Link to="/cart" className="flex items-center justify-center bg-white rounded-xl h-12 text-gray-600 font-bold text-xl m-1 p-1 w-3/5">
          <p>Cart</p>
        </Link>
        <Link to="/orders" className="flex items-center justify-center bg-white rounded-xl h-12 text-gray-600 font-bold text-xl m-1 p-1 w-3/5">
          <p>Orders</p>
        </Link>
      </div>
    </div>
  );
};

export default CusDashboard;
