import { apiSlice } from "../api/apiSlice";

const ordersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOrder: builder.query({
      query: () => ({
        url: `get-orders`,
        method: "GET",
        credentials: "include" as const,
      }),
    }),

    getStripePublishableKey: builder.query({
      query: () => ({
        url: `payment/stripepublishablekey`,
        method: "GET",
        credentials: "include" as const,
      }),
    }),

    // amount is derived server-side from the course's real price -- see
    // newPayment in orderController.ts. Only courseId is sent here.
    createPaymentIntent: builder.mutation({
      query: (courseId: string) => ({
        url: "payment",
        method: "POST",
        body: { courseId },
        credentials: "include" as const,
      }),
    }),

    createOrder: builder.mutation({
      query: ({ courseId, payment_info }) => ({
        url: "create-order",
        method: "POST",
        body: { courseId, payment_info },
        credentials: "include" as const,
      }),
    }),
  }),
});

export const {
  useGetOrderQuery,
  useGetStripePublishableKeyQuery,
  useCreateOrderMutation,
  useCreatePaymentIntentMutation,
} = ordersApi;
