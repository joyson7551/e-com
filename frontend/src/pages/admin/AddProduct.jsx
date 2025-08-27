// import { useForm } from "react-hook-form";
// import { useAddProductMutation } from "../../features/admin/adminApi";
// import { toast } from "react-toastify";

// const AddProduct = () => {
//   const [addProduct] = useAddProductMutation();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm();

//   const onSubmit = async (data) => {
//     const tagsArray = data.tags
//       ? data.tags
//           .split(",")
//           .map((tag) => tag.trim())
//           .filter((tag) => tag.length > 0)
//       : [];

//     const imageFiles =
//       data.images && data.images.length > 0 ? Array.from(data.images) : [];

//     const payload = {
//       title: data.title,
//       description: data.description,
//       category: data.category,
//       price: Number(data.price),
//       stock: Number(data.stock),
//       tags: tagsArray,
//       images: imageFiles,
//     };

//     try {
//       const response = await addProduct(payload).unwrap();
//       console.log(response);
//       toast.success("Product Added successfully");
//       reset();
//     } catch (error) {
//       toast.error("Failed to add Product");
//       console.error(error, "failed to Add product");
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="flex flex-col gap-4 max-w-lg mx-auto mt-8 bg-white p-6 rounded shadow"
//     >
//       <input
//         {...register("title", { required: true })}
//         placeholder="Product Title"
//         className="border p-2 rounded"
//       />
//       {errors.title && (
//         <span className="text-red-500 text-sm">Title is required</span>
//       )}

//       <textarea
//         {...register("description", { required: true })}
//         placeholder="Product Description"
//         className="border p-2 rounded resize-none"
//       />
//       {errors.description && (
//         <span className="text-red-500 text-sm">Description is required</span>
//       )}

//       <select
//         {...register("category", { required: true })}
//         className="border p-2 rounded bg-white"
//         defaultValue=""
//       >
//         <option value="" disabled>
//           Select Category
//         </option>
//         <option value="electronics">Electronics</option>
//         <option value="homeappliances">Home Appliances</option>
//       </select>
//       {errors.category && (
//         <span className="text-red-500 text-sm">Category is required</span>
//       )}

//       <input
//         type="number"
//         {...register("price", { required: true, min: 0 })}
//         placeholder="Price"
//         className="border p-2 rounded"
//       />
//       {errors.price && (
//         <span className="text-red-500 text-sm">Valid price required</span>
//       )}

//       <input
//         type="number"
//         {...register("stock", { required: true, min: 0 })}
//         placeholder="Stock Count"
//         className="border p-2 rounded"
//       />
//       {errors.stock && (
//         <span className="text-red-500 text-sm">Valid stock count required</span>
//       )}

//       <input
//         type="file"
//         {...register("images",{required:false, min:0, max:3})}
//         multiple
//         accept="image/*"
//         className="border p-2 rounded"
//       />
//       {errors.stock && <span className="text-red-500 text-sm">You an upload maximum of 3 images now</span>}

//       <input
//         type="file"
//         {...register("images", {
//           validate: (files) => {
//             if (!files) return true; // allow empty
//             if (files.length > 3) return "You can upload a maximum of 3 images";
//             return true;
//           },
//         })}
//         multiple
//         accept="image/*"
//         className="border p-2 rounded"
//       />
//       {errors.images && (
//         <span className="text-red-500 text-sm">{errors.images.message}</span>
//       )}

//       <input
//         {...register("tags")}
//         placeholder="Tags (e.g. new, featured, sale)"
//         className="border p-2 rounded"
//       />

//       <input
//         type="submit"
//         value="Add Product"
//         className="bg-blue-500 text-white p-2 rounded cursor-pointer hover:bg-blue-600"
//       />
//     </form>
//   );
// };

// export default AddProduct;


import { useForm } from "react-hook-form";
import { useAddProductMutation } from "../../features/admin/adminApi";
import { toast } from "react-toastify";

const AddProduct = () => {
  const [addProduct] = useAddProductMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    const tagsArray = data.tags
      ? data.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0)
      : [];

    const imageFiles =
      data.images && data.images.length > 0 ? Array.from(data.images) : [];

    const payload = {
      title: data.title,
      description: data.description,
      category: data.category,
      price: Number(data.price),
      stock: Number(data.stock),
      tags: tagsArray,
      images: imageFiles,
    };

    try {
      const response = await addProduct(payload).unwrap();
      console.log(response);
      toast.success("Product Added successfully");
      reset();
    } catch (error) {
      toast.error("Failed to add Product");
      console.error(error, "failed to Add product");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 max-w-lg mx-auto mt-8 bg-white p-6 rounded shadow"
    >
      <input
        {...register("title", { required: true })}
        placeholder="Product Title"
        className="border p-2 rounded"
      />
      {errors.title && (
        <span className="text-red-500 text-sm">Title is required</span>
      )}

      <textarea
        {...register("description", { required: true })}
        placeholder="Product Description"
        className="border p-2 rounded resize-none"
      />
      {errors.description && (
        <span className="text-red-500 text-sm">Description is required</span>
      )}

      <select
        {...register("category", { required: true })}
        className="border p-2 rounded bg-white"
        defaultValue=""
      >
        <option value="" disabled>
          Select Category
        </option>
         <option value="Home Appliances">Home Appliances</option>
        <option value="Electronic Gadgets">Electronic Gadgets</option>
        <option value="Smart Gadget">Smart Gadgets</option>
        <option value="Smart Watch">Smart Watch</option>
        <option value="Smart Phones">Smart Phones</option>
        <option value="Monitors and Displays">Monitors and Displays</option>
      </select>
      {errors.category && (
        <span className="text-red-500 text-sm">Category is required</span>
      )}

      <input
        type="number"
        {...register("price", { required: true, min: 0 })}
        placeholder="Price"
        className="border p-2 rounded"
      />
      {errors.price && (
        <span className="text-red-500 text-sm">Valid price required</span>
      )}

      <input
        type="number"
        {...register("stock", { required: true, min: 0 })}
        placeholder="Stock Count"
        className="border p-2 rounded"
      />
      {errors.stock && (
        <span className="text-red-500 text-sm">Valid stock count required</span>
      )}

      <input
        type="file"
        {...register("images",{required:false, min:0, max:3})}
        multiple
        accept="image/*"
        className="border p-2 rounded"
      />
      {errors.stock && <span className="text-red-500 text-sm">You an upload maximum of 3 images now</span>}

      <input
        type="file"
        {...register("images", {
          validate: (files) => {
            if (!files) return true; // allow empty
            if (files.length > 3) return "You can upload a maximum of 3 images";
            return true;
          },
        })}
        multiple
        accept="image/*"
        className="border p-2 rounded"
      />
      {errors.images && (
        <span className="text-red-500 text-sm">{errors.images.message}</span>
      )}

      <input
        {...register("tags")}
        placeholder="Tags (e.g. new, featured, sale)"
        className="border p-2 rounded"
      />

      <input
        type="submit"
        value="Add Product"
        className="bg-blue-500 text-white p-2 rounded cursor-pointer hover:bg-blue-600"
      />
    </form>
  );
};

export default AddProduct;
