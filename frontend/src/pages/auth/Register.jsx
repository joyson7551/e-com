import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { setCredentials } from "../../features/auth/authSlice";
import { useRegisterMutation } from "../../features/auth/authApi";
import { useState } from "react";

const Register = () => {
  const [errorMsg, setErrorMsg] = useState("");
  const [registerUser] = useRegisterMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    console.log(data);
    try {
      const response = await registerUser(data).unwrap();
      console.log(response, "<=== the response print here..");
      dispatch(setCredentials({ token: response.token, user: response.user }));
      navigate("/login", { replace: true });
      setErrorMsg("Registeration success..");
    } catch (error) {
      console.error(
        "Registration Failed..",
        error?.data?.message || error.message
      );
      setErrorMsg("Registeration Failed, or already User..");
    }
  };

  return (
    <div className="h-180 bg-[#313B47] text-white items-center justify-center flex pt-10">
      <div className=" bg-[#313B47] flex items-center justify-center p-12">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md">
          {/* <h2 className="text-2xl font-bold mb-8">Create your account</h2> */}

          <div className="mb-6">
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              {...register("name", {
                required: "Name is required..",
                maxLength: {
                  value: 20,
                  message: "Name cannot exceed 20 charectors",
                },
                pattern: {
                  value: /^[A-Z][a-z]*\s[A-Z][a-z]*$/,
                  message: "First letter must be uppercase..",
                },
              })}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Firstname Lastname"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
            )}
          </div>

          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="mb-6">
            <label htmlFor="role" className="block text-sm font-medium mb-2">
              Role
            </label>
            <select
              id="role"
              {...register("role", {
                required: "Role selection is required",
              })}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Role</option>
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && (
              <p className="mt-1 text-sm text-red-400">{errors.role.message}</p>
            )}
          </div>

          <div className="mb-8">
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-2"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-[#75939D] text-black font-medium rounded-lg hover:bg-gray-200 transition duration-200"
          >
            Register
          </button>

          <p className="mt-6 text-center text-gray-400">
            Already have an account?{" "}
            <a href="/login" className="text-white hover:underline">
              Sign in
            </a>
          </p>
          {errorMsg && (
            <div className="flex items-center justify-center h-20">
              <p className="text-red-500">{errorMsg}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Register;
