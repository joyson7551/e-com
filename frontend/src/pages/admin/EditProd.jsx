import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useUpdateProductMutation } from "../../features/admin/adminApi";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const EditProd = () => {
  const [updateProduct] = useUpdateProductMutation();
  const location = useLocation();
  const productToEdit = location.state?.productToEdit;
  const [selectedImages, setSelectedImages] = useState([]);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: productToEdit?.title || "",
      description: productToEdit?.description || "",
      category: productToEdit?.category || "",
      price: productToEdit?.price || "",
      stock: productToEdit?.stock || "",
      tags: productToEdit?.tags?.join(", ") || "",
    },
  });

  const onImageChange = (e) => {
    setSelectedImages(Array.from(e.target.files));
  };

  const onSubmit = async (data) => {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("category", data.category);
    formData.append("price", data.price);
    formData.append("stock", data.stock);

    const tagArray = data.tags
      ? data.tags.split(",").map((tag) => tag.trim())
      : [];
    tagArray.forEach((tag) => formData.append("tags", tag));

    selectedImages.forEach((file) => formData.append("images", file));

    try {
      await updateProduct({ id: productToEdit._id, formData }).unwrap();
      toast.success("Product updated successfully");
      navigate("/profile");
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed");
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
        defaultValue={productToEdit?.category || ""}
      >
        <option value="" disabled>
          Select Category
        </option>
        <option value="Home Appliances">Home Appliances</option>
        <option value="Electronic Gadgets">Electronic Gadgets</option>
        <option value="Smart Gadget">Smart Gadgets</option>
        <option value="Smart Phones">Smart Phones</option>
        <option value="Smart Watch">Smart Watch</option>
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
        multiple
        accept="image/*"
        onChange={onImageChange}
        className="border p-2 rounded"
      />

      <input
        {...register("tags")}
        placeholder="Tags (e.g. new, featured, sale)"
        className="border p-2 rounded"
      />

      <input
        type="submit"
        value="Update Product"
        className="bg-green-500 text-white p-2 rounded cursor-pointer hover:bg-green-600"
      />
    </form>
  );
};

export default EditProd;
