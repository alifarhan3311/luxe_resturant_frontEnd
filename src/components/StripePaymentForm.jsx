/**
 * StripePaymentForm — renders the Stripe Payment Element inside a form.
 * Parent passes `clientSecret` obtained from the backend.
 * On success, calls `onSuccess()` so parent can create the DB order.
 */
import { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { FiLock } from "react-icons/fi";

const StripePaymentForm = ({ onSuccess, total }) => {
  const stripe   = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    // Confirm without redirect — we'll create the DB order ourselves after success
    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {},
      redirect: "if_required",
    });

    if (stripeError) {
      setError(stripeError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent && paymentIntent.status === "succeeded") {
      await onSuccess(paymentIntent.id);
    } else {
      setError("Payment was not completed. Please try again.");
    }
    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement
        options={{
          layout: "tabs",
          defaultValues: { billingDetails: { address: { country: "PK" } } },
        }}
      />

      {error && (
        <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || processing}
        className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <FiLock size={14} />
        {processing
          ? "Processing..."
          : `Pay Rs. ${total?.toFixed(0) ?? "..."} Securely`}
      </button>

      <p className="text-xs text-ivory/30 text-center flex items-center justify-center gap-1">
        <FiLock size={11} />
        Secured by Stripe — your card details are never stored on our servers
      </p>
    </form>
  );
};

export default StripePaymentForm;
