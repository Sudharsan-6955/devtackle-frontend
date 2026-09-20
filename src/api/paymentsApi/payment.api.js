import api from "../axios";

/**
 * Create a Razorpay order to unlock an AI Hint (₹19)
 */
export const createHintOrderApi = async (problemId) => {
  const { data } = await api.post("/payments/create-order", { problemId });
  return data;
};

/**
 * Verify Razorpay payment signature and unlock the hint
 */
export const verifyPaymentApi = async ({ orderId, paymentId, signature, problemId }) => {
  const { data } = await api.post("/payments/verify", {
    orderId,
    paymentId,
    signature,
    problemId,
  });
  return data;
};
