// import { useSelector } from "react-redux";
// import Dashboard from "./Dashboard";
// import DisplayProds from "./DisplayProds";
// import { useNavigate } from "react-router-dom";

// const Profile = () => {
//   const user = useSelector((state) => state.auth.user);
//   const navigate = useNavigate();

//   console.log(user);

//   const handleAddProduct = () => {
//     navigate("/addproduct");
//   };
//   return (
//     <div className="bg-white h-screen">
//       <div>
//         <Dashboard />
//       </div>
//       <div className="border-2 rounded m-1 p-2">
//         <p>Welcome, {user.name}</p>
//         <p>
//           Role:{" "}
//           <span className="font-bold text-green-600 underline">{user.role}</span>
//         </p>
//         <p>Company Name:</p>
//         <p>Total Products Sold:</p>
//         <p>Total Products Returned / Defective :</p>
//         <p>Total Products Now Available at store:</p>
//       </div>
//       <hr />
//       <div className="flex justify-center">
//         <button
//           onClick={handleAddProduct}
//           className="bg-yellow-400 rounded w-2/5 p-2 m-2"
//         >
//           Add Product +
//         </button>
//       </div>

//       <DisplayProds />
//     </div>
//   );
// };
// export default Profile;

//==========================
import { useSelector } from "react-redux";
import Dashboard from "./Dashboard";
import DisplayProds from "./DisplayProds";
import { useNavigate } from "react-router-dom";
import { useGetSellerOrdersQuery } from "../../features/admin/adminApi";

const Profile = () => {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  // console.log(user);
  const { data } = useGetSellerOrdersQuery();
  const dataReceived = data?.data
  // console.log(dataReceived,"data from the usesellerordersquery")
  
  const handleAddProduct = () => {
    navigate("/addproduct");
  };
  
  const totlaOrders = dataReceived || [] 
console.log(totlaOrders)
const ProductsSold = totlaOrders.length
const cancelledOrders = totlaOrders.filter((c)=> c.status === "cancelled") || []
  const count = cancelledOrders.length || []
  console.log(count)
  
  
  return (

    <div className="bg-gray-300 h-full">
      <div className="p-1">
        <Dashboard />
      </div>
      <div className="rounded m-2 mt-0 p-3 bg-white text-black font-bold">
        <p>Welcome, {user.name}</p>
        <p>
          Role:{" "}
          <span className="font-bold text-green-600 underline">
            {user.role}
          </span>
        </p>
        <p>Total Products Sold:{ ProductsSold}</p>
        <p>Total Products Returned / Defective : {count}</p>
      </div>
      <hr />
      <div className="flex justify-center">
        <button
          onClick={handleAddProduct}
          className="bg-yellow-400 rounded w-2/5 p-2 m-2"
        >
          Add Product +
        </button>
      </div>
      <div className="p-2">
        <DisplayProds />
      </div>
    </div>
  );
};
export default Profile;
