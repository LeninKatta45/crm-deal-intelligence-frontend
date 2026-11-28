import api from '@/lib/api';

declare global {
    interface Window {
        Razorpay: any;
    }
}

export interface OrderResponse {
    order_id: string;
    currency: string;
    amount: number;
    key_id: string; // Public Key
    notes?: Record<string, any>;
}

export const paymentService = {
    // Create Order on Backend
    async createOrder(planType: string) {
        // planType: 'founder_annual', 'team_annual', etc.
        const response = await api.post<OrderResponse>('/api/v1/payments/create-order', {
            plan_type: planType,
            currency: "USD" // Or INR based on requirement. User said $299. Let's assume Backend handles conversion or is in USD. 
            // Note: Razorpay supports USD but India merchants usually transact INR. 
            // User said "$299". I will send plan_type and let backend decide amount.
        });
        return response.data;
    },

    // Verify Payment on Backend
    async verifyPayment(orderId: string, paymentId: string, signature: string) {
        const response = await api.post('/api/v1/payments/verify', {
            razorpay_order_id: orderId,
            razorpay_payment_id: paymentId,
            razorpay_signature: signature
        });
        return response.data;
    },

    // Load Razorpay Script
    loadScript() {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    }
};
