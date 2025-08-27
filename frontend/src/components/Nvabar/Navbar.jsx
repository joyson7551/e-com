import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-blue-800 text-orange-300 px-6 py-4 shadow">
      <div className="flex justify-between items-center w-full">
        <div className="flex gap-6 items-center">
          {token && (
            <Link to="/profile" className="font-semibold text-xl">
              Dashboard
            </Link>
          )}
        </div>

        <div className="text-4xl font-bold text-center">
          <Link to="/">E-Shop</Link>
        </div>

        <div className="flex gap-4 font-semibold items-center">
          <Link to="/" className="font-semibold text-xl">
            Home
          </Link>

          {token ? (
            <>
              <Link to="/cart" className="font-semibold text-xl">
                Cart
              </Link>
              <button className="font-semibold text-xl" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
