import { toast } from "react-toastify";
import {
  useDeleteProductMutation,
  useGetAllproductsQuery,
} from "../../features/admin/adminApi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const DisplayProds = () => {
  const { data } = useGetAllproductsQuery();
  const [deleteProduct] = useDeleteProductMutation();
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const products = data?.data || [];
  // console.log(products, "checking products from the rtk");
  const handleEdit = (product) => {
    navigate("/editproduct", { state: { productToEdit: product } });
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id).unwrap();
      toast.success("Product deleted successfully", {
        style: { backgroundColor: "#282F4B", color: "#fff" },
      });
    } catch (error) {
      console.error(error, "Delete failed");
      toast.error("Failed to delete Product");
    }
  };

  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) => {
    const keyword = searchTerm.toLowerCase();
    const matchesSearch =
      p.title?.toLowerCase().includes(keyword) ||
      p.category?.toLowerCase().includes(keyword) ||
      p.tags?.join(",").toLowerCase().includes(keyword);

    const matchesCategory =
      !categoryFilter ||
      p.category?.toLowerCase() === categoryFilter.toLowerCase();

    const matchesPrice =
      (!minPrice || p.price >= parseFloat(minPrice)) &&
      (!maxPrice || p.price <= parseFloat(maxPrice));

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 p-4">
        <div>
          <label className="block text-sm mb-1 font-medium">
            Category Filter:
          </label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border px-2 py-1 rounded"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col items-start">
          <label className="block text-sm mb-1 font-medium">Search:</label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="border px-4 py-2 rounded w-full max-w-md"
          />
        </div>

        <div>
          <label className="block text-sm mb-1 font-medium">Price Range:</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min"
              className="border px-2 py-1 rounded w-20"
            />
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max"
              className="border px-2 py-1 rounded w-20"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-start flex-wrap gap-4 p-4">
        {filteredProducts.length === 0 ? (
          <p className="text-gray-600 text-sm">
            No products match your filters
          </p>
        ) : (
          filteredProducts.map((p) => (
            <div className="border p-4 w-61 shadow-md rounded" key={p._id}>
              <p className="text-xs capitalize">{p.category}</p>

              {p.images?.length > 0 ? (
                <div className="flex gap-2 flex-wrap mt-2">
                  {p.images.map((imgUrl, index) => (
                    <img
                      key={index}
                      src={imgUrl}
                      alt={`Product image ${index + 1}`}
                      className="h-20 w-20 object-cover rounded border"
                    />
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm italic">
                  No images uploaded
                </p>
              )}

              <p className="font-semibold mt-2">{p.title}</p>
              <p className="text-sm text-gray-600">{p.description}</p>
              <p className="text-sm text-black">
                <span className="font-bold">Price: ₹</span> {p.price}
              </p>
              <p className="text-sm">Stock: {p.stock}</p>
              <p className="text-sm">_id: {p._id}</p>

              <button
                onClick={() => handleEdit(p)}
                className="bg-blue-500 rounded p-1 mt-3 m-1 w-full hover:bg-blue-600 text-white text-sm"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(p._id)}
                className="bg-blue-500 hover:bg-blue-600 rounded p-1 m-1 w-full text-white text-sm"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DisplayProds;
