import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { loadRazorpayScript } from "../../utils/loadRazorpay";
import "./RazorpayPayment.css";

type RazorpayPaymentProps = {
  amount: number;
};

export default function RazorpayPayment({ amount }: RazorpayPaymentProps) {
  const { clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    // 1. Load Razorpay Script
    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      alert("Failed to load Razorpay SDK. Check your internet connection.");
      setLoading(false);
      return;
    }

    try {
      // 2. Request backend to create an order
      const response = await fetch("http://localhost:5000/api/payment/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount }),
      });

      if (!response.ok) {
        throw new Error("Failed to create order from server.");
      }

      const order = await response.json();

      // 3. Configure Razorpay checkout options
      const options: RazorpayOptions = {
        key: 'rzp_test_abc123xyz', // Replace with your Public Test Key ID
        amount: order.amount,
        currency: order.currency,
        name: "Maxxie Fashion",
        description: "Order Checkout Payment",
        order_id: order.id,
        handler: async function (paymentResponse) {
          try {
            // 4. Verify payment signature on backend
            const verifyResponse = await fetch("http://localhost:5000/api/payment/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
              }),
            });

            const result = await verifyResponse.json();

            if (verifyResponse.ok && result.success) {
              alert("🎉 Payment Successful! Thank you for your purchase.");
              clearCart();
              window.location.href = "/";
            } else {
              alert("❌ Payment Verification Failed: " + (result.message || "Unknown error"));
            }
          } catch (err) {
            console.error("Verification error:", err);
            alert("Error verifying payment.");
          }
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#e75f72",
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();

    } catch (error) {
      console.error("Payment error:", error);
      alert("Could not process payment. Is the backend server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="payment-card">
      <p className="eyebrow">PAYMENT</p>
      <h2>Razorpay Secure Checkout</h2>
      <p>Click below to complete your checkout safely using Razorpay test gateway.</p>
      <div className="demo-qr" aria-label="Demo QR code">
        <span>R</span>
      </div>
      <strong>Total amount: Rs.{amount.toLocaleString("en-IN")}</strong>
      <button 
        type="button" 
        onClick={handlePayment} 
        disabled={loading}
        style={{ cursor: loading ? "not-allowed" : "pointer" }}
      >
        {loading ? "PROCESSING..." : "PAY WITH RAZORPAY"}
      </button>
    </section>
  );
}
