// import { toast } from "react-toastify";
// import { useGetProductsPaginationQuery } from "../../features/admin/adminApi";
// import { useOrderProductMutation } from "../../features/cutomer/customerApi";
// import { useState } from "react";
// const ProductList = () => {
  
//   const [page, setPage] = useState(1);
//     const limit = 4;
  
//     const [searchTerm, setSearchTerm] = useState("");
//     const [categoryFilter, setCategoryFilter] = useState("");
//     const [minPrice, setMinPrice] = useState("");
//     const [maxPrice, setMaxPrice] = useState("");
  
//     const { data, isLoading, isError } = useGetProductsPaginationQuery({
//       page,
//       limit,
//     });
//     const [addToCart] = useOrderProductMutation();
  
//     const products = data?.data || [];
//     const totalPages = data?.totalPages || 1;
  
//     const handleAddToCart = async (productId) => {
//       try {
//         await addToCart({ id: productId }).unwrap();
//         console.log("Product added to cart");
//         toast.success("Added to Cart", {
//           style: { backgroundColor: "#282F4B", color: "#fff" },
//         });
//       } catch (error) {
//         console.error("Failed to add to cart", error);
//         toast.error("Failed to add to cart");
//       }
//     };
  
//     const categories = [...new Set(products.map((p) => p.category))];
  
//     const filteredProducts = products.filter((p) => {
//       const keyword = searchTerm.trim().toLowerCase();
//       const matchesSearch =
//         p.title?.toLowerCase().includes(keyword) ||
//         p.category?.toLowerCase().includes(keyword) ||
//         (p.tags || []).join(",").toLowerCase().includes(keyword);
  
//       const matchesCategory =
//         !categoryFilter ||
//         p.category?.toLowerCase().trim() === categoryFilter.toLowerCase().trim();
  
//       const matchesPrice =
//         (minPrice === "" || Number(p.price) >= parseFloat(minPrice)) &&
//         (maxPrice === "" || Number(p.price) <= parseFloat(maxPrice));
  
//       return matchesSearch && matchesCategory && matchesPrice;
//     });
  
  
//   return (
//     <div className="bg-white drop-shadow-lg p-2 m-0 rounded-2xl" >
//       <div className="flex flex-wrap gap-6 justify-center mb-6">
//       <div>
//         <label className="block text-sm font-medium mb-1">Category</label>
//         <select
//           value={categoryFilter}
//           onChange={(e) => setCategoryFilter(e.target.value)}
//           className="border px-2 py-1 rounded w-48"
//         >
//           <option value="">All Categories</option>
//           {categories.map((cat) => (
//             <option key={cat} value={cat}>
//               {cat}
//             </option>
//           ))}
//         </select>
//       </div>

//       <div>
//         <label className="block text-sm font-medium mb-1">Search</label>
//         <input
//           type="text"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           placeholder="Search products..."
//           className="border px-4 py-2 rounded w-64"
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium mb-1">Price Range</label>
//         <div className="flex gap-2">
//           <input
//             type="number"
//             value={minPrice}
//             onChange={(e) => setMinPrice(e.target.value)}
//             placeholder="Min"
//             className="border px-2 py-1 rounded w-24"
//           />
//           <input
//             type="number"
//             value={maxPrice}
//             onChange={(e) => setMaxPrice(e.target.value)}
//             placeholder="Max"
//             className="border px-2 py-1 rounded w-24"
//           />
//         </div>
//       </div>
//     </div>

//     {isLoading ? (
//       <p className="text-center py-8 text-gray-600">Loading products...</p>
//     ) : isError ? (
//       <p className="text-center py-8 text-red-500">Failed to load products</p>
//     ) : filteredProducts.length === 0 ? (
//       <p className="text-gray-600 text-center py-8">No products found</p>
//     ) : (
//       <>
//         <div className="space-y-4 drop-shadow-lg ">
//           {filteredProducts.map((p) => (
//             <div key={p._id} className="border-3 bg-gray-300 border-gray-300 rounded drop-shadow-lg p-4 w-full">
//               <div className="flex flex-row items-center justify-between gap-4 flex-wrap">
//                 <div className="w-24 h-24 flex-shrink-0">
//                   {p.images?.length > 0 ? (
//                     <img
//                       src={p.images[0]}
//                       alt={p.title}
//                       className="w-full h-full object-cover rounded"
//                     />
//                   ) : (
//                     <div className="w-24 h-24  bg-gray-100 rounded flex items-center justify-center">
//                       <p className="text-gray-400">No image</p>
//                     </div>
//                   )}
//                 </div>

//                 <div className="flex-1 min-w-[150px]">
//                   <p className="text-xs text-gray-500">{p.category}</p>
//                   <h3 className="font-semibold text-lg">{p.title}</h3>
//                   <p className="text-gray-600 mt-2">{p.description}</p>


//                   <div className="mt-4 flex items-center gap-4">
//                     <div>
//                       <p className="font-bold text-lg">₹{p.price}</p>
//                       <p className="text-sm">Stock: {p.stock}</p>
//                     </div>
//                     <div className="flex-grow"></div> 
//                     <button
//                       onClick={() => handleAddToCart(p._id)}
//                       className="bg-blue-500 drop-shadow-lg hover:bg-blue-600 text-white py-2 px-4 rounded"
//                     >
//                       Add to Cart
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="flex justify-center gap-4 mt-6">
//           <button
//             disabled={page === 1}
//             onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//             className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
//           >
//             Prev
//           </button>
//           <span className="px-3 py-1 bg-white border rounded text-sm font-medium">
//             Page {page} of {totalPages}
//           </span>
//           <button
//             disabled={page === totalPages}
//             onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
//             className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       </>
//     )}
//     </div>
//   )
// }

// export default ProductList

import { toast } from "react-toastify";
import { useGetProductsPaginationQuery } from "../../features/admin/adminApi";
import { useOrderProductMutation } from "../../features/cutomer/customerApi";
import { useEffect, useState } from "react";
const ProductList = () => {
  const [page, setPage] = useState(1);
  const limit = 4;
  
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  
  const [delayedLoading, setDelayedLoading] = useState(true);
    const { data, isLoading, isError } = useGetProductsPaginationQuery({
      page,
      limit,
    });
    
    useEffect(() => {
  if (!isLoading) {
    const timeout = setTimeout(() => setDelayedLoading(false), 2500);
    return () => clearTimeout(timeout);
  }
}, [isLoading]);
    const [addToCart] = useOrderProductMutation();
  
    const products = data?.data || [];
    const totalPages = data?.totalPages || 1;
  
    const handleAddToCart = async (productId) => {
      try {
        await addToCart({ id: productId }).unwrap();
        console.log("Product added to cart");
        toast.success("Added to Cart", {
          style: { backgroundColor: "#282F4B", color: "#fff" },
        });
      } catch (error) {
        console.error("Failed to add to cart", error);
        toast.error("Failed to add to cart");
      }
    };
  
    const categories = [...new Set(products.map((p) => p.category))];
  
    const filteredProducts = products.filter((p) => {
      const keyword = searchTerm.trim().toLowerCase();
      const matchesSearch =
        p.title?.toLowerCase().includes(keyword) ||
        p.category?.toLowerCase().includes(keyword) ||
        (p.tags || []).join(",").toLowerCase().includes(keyword);
  
      const matchesCategory =
        !categoryFilter ||
        p.category?.toLowerCase().trim() === categoryFilter.toLowerCase().trim();
  
      const matchesPrice =
        (minPrice === "" || Number(p.price) >= parseFloat(minPrice)) &&
        (maxPrice === "" || Number(p.price) <= parseFloat(maxPrice));
  
      return matchesSearch && matchesCategory && matchesPrice;
    });
  
  
  return (
    <div className="bg-white drop-shadow-lg p-2 m-0 rounded-2xl" >
      <div className="flex flex-wrap gap-6 justify-center mb-6">
      <div>
        <label className="block text-sm font-medium mb-1">Category</label>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border px-2 py-1 rounded w-48"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Search</label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products..."
          className="border px-4 py-2 rounded w-64"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Price Range</label>
        <div className="flex gap-2">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min"
            className="border px-2 py-1 rounded w-24"
          />
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max"
            className="border px-2 py-1 rounded w-24"
          />
        </div>
      </div>
    </div>

    {delayedLoading ? (
  <div className="space-y-4 animate-pulse">
  {/* // <div className="animate-pulse-slow bg-gray-300 h-4 w-48 rounded"> */}

    {[...Array(limit)].map((_, index) => (
      <div key={index} className="bg-gray-200 rounded p-4 w-full h-32">
        <div className="flex gap-4 items-center">
          <div className="w-24 h-24 bg-gray-300 rounded"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
            <div className="h-4 bg-gray-300 rounded w-full"></div>
          </div>
        </div>
      </div>
    ))}
  </div>

    ) : isError ? (
      <p className="text-center py-8 text-red-500">Failed to load products</p>
    ) : filteredProducts.length === 0 ? (
      <p className="text-gray-600 text-center py-8">No products found</p>
    ) : (
      <>
        <div className="space-y-4 p-3 drop-shadow-lg ">
          {filteredProducts.map((p) => (
            <div key={p._id} className="border-3 bg-gray-300 border-gray-300 rounded drop-shadow-lg p-4 w-full">
              <div className="flex flex-row items-center justify-between gap-4 flex-wrap">
                <div className="w-24 h-24 flex-shrink-0">
                  {p.images?.length > 0 ? (
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      className="w-full h-full object-cover rounded"
                    />
                  ) : (
                    <div className="w-24 h-24  bg-gray-100 rounded flex items-center justify-center">
                      <p className="text-gray-400">No image</p>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-[150px]">
                  <p className="text-xs text-gray-500">{p.category}</p>
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <p className="text-gray-600 mt-2">{p.description}</p>


                  <div className="mt-4 flex items-center gap-4">
                    <div>
                      <p className="font-bold text-lg">₹{p.price}</p>
                      <p className="text-sm">Stock: {p.stock}</p>
                    </div>
                    <div className="flex-grow"></div> 
                    <button
                      onClick={() => handleAddToCart(p._id)}
                      className="bg-blue-500 drop-shadow-lg hover:bg-blue-600 text-white py-2 px-4 rounded"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-3 py-1 bg-white border rounded text-sm font-medium">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </>
    )}
    </div>
  )
}

export default ProductList
