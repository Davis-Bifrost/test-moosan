'use client';

import { loadStripe } from '@stripe/stripe-js';
import { CreditCard } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

import { useStripePaymentMutation } from '@/app/_redux/services/paymentApi';

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(process.env.STRIPE_SECRET_KEY);
/**
 * Component for displaying Stripe Checkout payment.
 * @param {object} props - Component props.
 * @param {object} props.transactionDetails - Details of the transaction.
 * @returns {JSX.Element} The StripeCheckout component.
 */
export default function StripeCheckout() {
	const router = useRouter();

	// Handle stripe checkout
	const [paymentWithStripe] = useStripePaymentMutation();

	const handleStripePayment = async () => {
		const data = {
			product: [
				{
					name: 'topup_package',
					price: 1000000,
					quantity: 1,
				},
			],
			successUrl: 'http://localhost:3001/en-my/payment/redirect/success/transactionRef',
		};

		try {
			const result = await paymentWithStripe(data).unwrap();
			if (result) {
				router.push(result.data);
			}
		} catch (error) {
			console.error(error);
		}
	};

	useEffect(() => {
		// Check to see if this is a redirect back from Checkout
		const query = new URLSearchParams(window.location.search);
		if (query.get('success')) {
			console.log('Order placed! You will receive an email confirmation.');
		}

		if (query.get('canceled')) {
			console.log('Order canceled -- continue to shop around and checkout when youre ready.');
		}
	}, []);

	return (
		<div className="px-10 py-6">
			<div className="cursor-pointer rounded-xl bg-[#E0EAEA]">
				<div
					onClick={handleStripePayment}
					className="flex flex-col items-center space-y-3 px-4 py-3 text-sm font-semibold">
					<CreditCard size={25} className="text-green-800" />
					<span className="text-[#1A3C40]">Pay With Stripe</span>
				</div>
			</div>
		</div>
	);
}
