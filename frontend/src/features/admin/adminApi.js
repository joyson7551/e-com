import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4456/auth/admin",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),

  endpoints: (builder) => ({
    addProduct: builder.mutation({
      query: (productData) => {
        const formData = new FormData();

        formData.append("title", productData.title);
        formData.append("description", productData.description);
        formData.append("category", productData.category);
        formData.append("price", productData.price);
        formData.append("stock", productData.stock);
        productData.tags.forEach((tag) => formData.append("tags", tag));

        productData.images.forEach((image) => formData.append("image", image));

        return {
          url: `/addproduct`,
          method: "POST",
          body: formData,
        };
      },
    }),

    getAllproducts: builder.query({
      query: () => "/products",
      providesTags: ["Products"],
    }),


    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/product/${id}/delete`,
        method: "DELETE",
      }),
    }),

    updateProduct: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/product/${id}/update`,
        method: "PATCH",
        body: formData,
        formData: true,
      }),
      invalidatesTags: ["Products"],
    }),

    getProductsPagination: builder.query({
      query: ({ page = 1, limit = 4 }) =>
        `/products/paginate?page=${page}&limit=${limit}`,
    }),

    updateStatus: builder.mutation({
      query: ({ status, orderId }) => ({
        url: `order/${orderId}/statusupdate`,
        method: "PATCH",
        body: { status, orderId },
      }),
    }),

    getOrdersByProduct: builder.query({
      query: (productId) => `/orders/${productId}`,
    }),

    getSellerOrders: builder.query({
      query: () => `/orders`,
    }),

    getBestSellingProducts: builder.query({
      query: (sellerId) => `/seller/${sellerId}/best-selling-products`,
    }),
    getOrderPerformance: builder.query({
      query: (sellerId) => `/seller/${sellerId}/order-performance`,
    }),

    // ==================
  }),
});

export const {
  useAddProductMutation,
  useGetAllproductsQuery,
  useDeleteProductMutation,
  useUpdateProductMutation,
  useGetProductsPaginationQuery,
  useUpdateStatusMutation,
  useGetOrdersByProductQuery,
  useGetSellerOrdersQuery,
  useGetBestSellingProductsQuery,
  useGetOrderPerformanceQuery,
} = adminApi;
