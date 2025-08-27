import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const customerApi = createApi({
  reducerPath: "customerApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4456",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),

  endpoints: (builder) => ({
    globalProducts: builder.query({
      query: () => "/products",
    }),

    getOrders: builder.query({
      query: () => "/user/auth/orders",
    providesTags: ["Orders"],
    }),

    deleteOrders: builder.mutation({
      query: (id) => ({
        url: `/user/auth/orders/${id}/delete`,
        method: "DELETE",
      }),
      invalidatesTags: ["Orders"],
    }),

    alterQuantity: builder.mutation({
      query: ({ id, quantity }) => ({
        url: `/user/auth/order/${id}/alterqnty`,
        method: "PATCH",
        body: { quantity },
      }),
    }),

    orderProduct: builder.mutation({
      query: ({ id, quantity, status }) => ({
        url: `/user/auth/product/${id}/order`,
        method: "POST",
        body: { quantity, status },
      }),
      invalidatesTags: ["Orders"],
    }),

    confirmCheckout: builder.mutation({
      query: (payload) => ({
        url: "/user/auth/checkout",
        method: "POST",
        body: payload,
      }),
    }),

    updateCustomerOrderStatus: builder.mutation({
      query: ({ status, orderId }) => ({
        url: `/user/auth/order/${orderId}/statusupdate`,
        method: "PATCH",
        body: { status, orderId },
      }),
    }),

    getUserDetails: builder.query({
      query: () => `/user/getuserdetails`,
    }),

  }),
});

export const {
  useGlobalProductsQuery,
  useGetOrdersQuery,
  useDeleteOrdersMutation,
  useAlterQuantityMutation,
  useOrderProductMutation,
  useConfirmCheckoutMutation,
  useUpdateCustomerOrderStatusMutation,
  useGetUserDetailsQuery
} = customerApi;
