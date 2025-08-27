import { useSelector } from "react-redux";
import CusDashboard from "./CusDashboard";
import Cart from "./Cart";

const CusProfile = () => {
  const user = useSelector((state) => state.auth.user);
  // console.log(user);

  return (
  
    <div className="bg-gray-300 h-full">
      <div className="p-1">
        <CusDashboard />
      </div>
      <div className="rounded m-2 mt-0 p-1 bg-white text-black font-bold">
        <div className="m-2">
          <p className="text-xl mb-3">Welcome, {user.name}</p>
          {/* <p>
            Role:{" "}
            <span className="font-bold text-green-600 underline">
              {user.role}
            </span>
          </p> */}
          {/* <p>Company Name:</p> */}
          <p>Total Satisfied Purchase:</p>
          <p>Total Products Returned / Defective:</p>
        </div>
      </div>
      <div className="p-2">
        <Cart />
      </div>
    </div>
  );
};
export default CusProfile;
