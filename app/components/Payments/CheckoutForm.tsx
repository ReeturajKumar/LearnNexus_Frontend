/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { styles } from "@/app/styless/style";
import { useCreateOrderMutation } from "@/redux/features/orders/ordersApi";
import {
  LinkAuthenticationElement,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import socketIo from "socket.io-client";
import "../Loader/loader.css";
const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";
const socketId = socketIo(ENDPOINT,{
  transports: ["websocket"],});

type Props = {
  setOpen: any;
  data: any;
  user: any;
};

const CheckoutForm = ({ setOpen, data,user }: Props) => {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [message, setMessage] = useState<any>("");
  const [createOrder, { data: orderData, error }] = useCreateOrderMutation();
  const [isLoading, setIsLoading] = useState(false);
  // Payment already succeeded with Stripe at this point -- we're just
  // waiting on our own createOrder + the redirect. Swaps the form out for a
  // themed "finishing up" screen instead of leaving a gap with nothing on
  // it while that happens.
  const [isEnrolling, setIsEnrolling] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setIsLoading(true);
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      setMessage(error.message);
      setIsLoading(false);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      setIsLoading(false);
      setIsEnrolling(true);
      createOrder({ courseId: data._id, payment_info: paymentIntent });
    }
  };

  useEffect(() => {
    if (orderData) {
      socketId.emit("notification", {
        title: "New Order",
        message: `You have a new order from ${data.name}`,
        userId: user._id,
      });
      // router.push, not next/navigation's redirect() -- redirect() is
      // meant for Server Components/Server Actions, and calling it here (a
      // Client Component) triggered a full page reload instead of a soft
      // client-side transition, which is what showed up as a blank white
      // flash on the old course page before course-access finished loading.
      // title/category/tags ride along as query params so course-access has
      // something real to show immediately, before its own fetch resolves.
      const qs = new URLSearchParams();
      if (data.name) qs.set("title", data.name);
      if (data.categories) qs.set("category", data.categories);
      if (Array.isArray(data.tags) && data.tags.length > 0) {
        qs.set("tags", data.tags.join(","));
      }
      const query = qs.toString();
      router.push(`/course-access/${data._id}${query ? `?${query}` : ""}`);
    }
    if (error) {
      setIsEnrolling(false);
      if ("data" in error) {
        const errorMessage = error as any;
        toast.error(errorMessage.data.message);
      }
    }
  }, [orderData, error, data._id, data.name, user._id, router]);

  if (isEnrolling) {
    return (
      <div className="w-full flex flex-col items-center justify-center gap-5 py-10 font-sans text-center">
        <div className="loader-brand">
          <div className="loader-ring" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-sm font-bold text-gray-900">Payment received!</h3>
          <p className="text-xs text-gray-500 font-medium max-w-[240px] mx-auto">
            Setting up your access to {data?.name || "the course"}…
          </p>
        </div>
        <div className="loader-progress">
          <span className="loader-progress-bar" />
        </div>
      </div>
    );
  }

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <LinkAuthenticationElement id="link-authentication-element" />
      <PaymentElement id="payment-element" />
      <button disabled={isLoading || !stripe || !elements} id="submit">
        <span id="button-text" className={`${styles.button} mt-2 !h-[35px]`}>
          {isLoading ? <div className="spinner" id="spinner"></div> : "Pay now"}
        </span>
      </button>
      {/* Show any error or success messages */}
      {message && <div id="payment-message">{message}</div>}
    </form>
  );
};

export default CheckoutForm;
