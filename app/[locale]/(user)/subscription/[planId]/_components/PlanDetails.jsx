'use client';
import { LoaderCircle, TriangleAlert, CircleCheckBig, CircleCheck } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX, useEffect } from 'react';
import { useDispatch } from 'react-redux';

import PaymentMethodList from '@/app/[locale]/(user)/payment/_components/PaymentMethodList';
import { BillingCycle } from '@/app/_lib/enums/BillingCycle';
import TransactionType from '@/app/_lib/enums/TransactionType';
import {
	useGetSubscriptionPlansQuery,
	useGetUserSubscriptionPlanQuery,
} from '@/app/_redux/services/subscriptionApi';
import { resetPaymentState, setItemId } from '@/app/_redux/slices/PaymentSlice';

/**
 * Renders the details of a subscription plan.
 * @param {object} root0 - The root object containing the planId
 * @param {string} root0.planId - The ID of the subscription plan
 * @returns {JSX.Element} The rendered details of a subscription plan
 */
export default function PlanDetails({ planId }) {
	const locale = useLocale();
	const t = useTranslations('SubscriptionPage');

	// Get subscription plans query.
	const { data: currentPlan } = useGetUserSubscriptionPlanQuery();
	const { data: planList, error, isLoading } = useGetSubscriptionPlansQuery({ locale });
	const plan = planList?.find((p) => p.planId === planId);

	// Set the plan Id to the payment slice.
	const dispatch = useDispatch();
	useEffect(() => {
		if (plan) {
			dispatch(setItemId(plan?.planId ?? null));
		}

		return () => {
			dispatch(resetPaymentState());
		};
	}, [dispatch, plan]);

	if (isLoading) return <Loading />;
	if (error) return <Error message={error?.message} />;
	if (!plan) return <PlanNotFound message={t('response.plan_not_found')} />;
	if (currentPlan?.planId === planId)
		return <CurrentPlan message={t('response.error.USER_SUBSCRIBED_PLAN')} />;

	return (
		<>
			<div className="relative mx-auto mb-10 overflow-hidden rounded-xl bg-white p-10">
				<h2 className="text-2xl font-semibold">
					{t('plans.subscribe_to', { planName: plan?.name?.[locale] })}
				</h2>

				<div className="mt-1 text-lg font-medium">
					<span>{plan?.display?.symbol}</span>
					<span>{plan?.display?.finalPrice}</span>
					<span>/</span>
					<span>{BillingCycle[plan?.billingCycle]?.[locale]}</span>
				</div>

				<div className="mt-5 space-y-3 bg-white">
					{plan?.features?.map((feature, index) => {
						return (
							<div key={index} className="flex items-center space-x-2">
								<CircleCheck size={20} />
								<span>{feature?.name?.[locale] ?? 'null'}</span>
							</div>
						);
					})}
				</div>
			</div>

			<div className="relative mx-auto overflow-hidden rounded-xl bg-white px-10 pb-8 pt-10">
				<PaymentMethodList
					itemId={plan?.planId}
					transactionType={TransactionType.SUBSCRIPTION}
				/>
			</div>
		</>
	);
}

const Loading = () => {
	return (
		<div className="relative w-full px-10 py-20">
			<LoaderCircle size={40} className="mx-auto animate-spin" />
		</div>
	);
};

const Error = ({ message }) => {
	return (
		<div className="relative w-full space-y-5 px-10 py-40">
			<TriangleAlert size={40} className="mx-auto text-red-600" />
			<div className="mx-auto max-w-80 text-center">{message}</div>
		</div>
	);
};

const PlanNotFound = ({ message }) => {
	return (
		<div className="relative w-full space-y-5 px-10 py-40">
			<TriangleAlert size={40} className="mx-auto" />
			<div className="mx-auto max-w-80 text-center">{message}</div>
		</div>
	);
};

const CurrentPlan = ({ message }) => {
	return (
		<div className="relative mx-auto mb-10 overflow-hidden rounded-xl bg-white px-10 py-40">
			<CircleCheckBig size={40} className="mx-auto text-[#1A3C40]" />
			<div className="text-center">{message}</div>
		</div>
	);
};
