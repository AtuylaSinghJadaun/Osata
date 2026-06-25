import { CartItem } from "../context/CartContext";
import { User } from "../context/AuthContext";

export interface OrderDetails {
  items: CartItem[];
  user?: User | null;
  totalAmount: number;
  shippingAddress?: any;
}

export const OrderService = {
  /**
   * Phase 1 Mock: Simulates a checkout process with a fake delay and success rate.
   * Phase 2: Will integrate with Payment Gateway (Stripe/Razorpay) and Supabase.
   */
  async processCheckout(orderDetails: OrderDetails): Promise<{ success: boolean; orderId?: string; error?: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock a 90% success rate
        if (Math.random() > 0.1) {
          resolve({
            success: true,
            orderId: `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
          });
        } else {
          resolve({
            success: false,
            error: "Payment declined by simulated gateway.",
          });
        }
      }, 1500);
    });
  }
};
