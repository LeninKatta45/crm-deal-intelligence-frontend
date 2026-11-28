import { useState } from 'react';
import { paymentService, OrderResponse } from '@/lib/services/payments';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export function usePayment() {
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { user } = useAuth(); // Might need user details for prefill

    const initiateCheckout = async (planType: string) => {
        if (!user) {
            toast('Please create an account to start your subscription.', {
                action: {
                    label: 'Sign Up',
                    onClick: () => router.push('/signup')
                }
            });
            router.push('/signup');
            return;
        }

        setLoading(true);
        try {
            // 1. Load Script
            const res = await paymentService.loadScript();
            if (!res) {
                toast.error('Razorpay SDK failed to load. Are you online?');
                return;
            }

            // 2. Create Order
            const orderData = await paymentService.createOrder(planType);

            // 3. Open Razorpay
            const options = {
                key: orderData.key_id,
                amount: orderData.amount,
                currency: orderData.currency,
                name: "DecisionOS",
                description: `Subscription for ${planType.replace('_', ' ').toUpperCase()}`,
                image: "https://your-logo-url.com/logo.png", // Replace with actual logo
                order_id: orderData.order_id,
                handler: async function (response: any) {
                    // 4. Verify Payment on Success
                    try {
                        const data = await paymentService.verifyPayment(
                            response.razorpay_order_id,
                            response.razorpay_payment_id,
                            response.razorpay_signature
                        );

                        if (data.status === 'success') {
                            toast.success('Payment Successful! Welcome Aboard. 🚀');
                            // Force reload to fetch new profile status
                            window.location.href = '/dashboard?payment=success';
                        }
                    } catch (verifyError) {
                        console.error(verifyError);
                        toast.error('Payment verified failed on server. Please contact support.');
                    }
                },
                prefill: {
                    name: user?.user_metadata?.first_name || '', // Assuming metadata structure
                    email: user?.email || '',
                    contact: '' // Can ask user for this
                },
                theme: {
                    color: "#6366F1" // Indigo
                }
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();

        } catch (error: any) {
            console.error("Payment Error:", error);
            toast.error(error.response?.data?.detail || 'Failed to initiate payment.');
        } finally {
            setLoading(false);
        }
    };

    return { initiateCheckout, loading };
}
