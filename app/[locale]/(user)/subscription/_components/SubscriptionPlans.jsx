'use client';
import { Check } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import { DangerAlert } from '@/app/_components/Alerts';
import { BillingCycle } from '@/app/_lib/enums/BillingCycle';
import {
	useGetSubscriptionPlansQuery,
	useGetUserSubscriptionPlanQuery,
} from '@/app/_redux/services/subscriptionApi';

export const SubscribeStatus = {
	SUBSCRIBED: 'SUBSCRIBED',
	ABLE_TO_SUBSCRIBE: 'ABLE_TO_SUBSCRIBE',
	NO_SUBSCRIBE: 'NO_SUBSCRIBE',
};

/**
 * Renders the subscription plans component.
 * @returns {JSX.Element} The rendered subscription plans component.
 */
export default function SubscriptionPlans() {
	const router = useRouter();

	const locale = useLocale();
	const t = useTranslations('SubscriptionPage');

	const { data: planList, error, isLoading } = useGetSubscriptionPlansQuery({ locale });
	const { data: currentPlan } = useGetUserSubscriptionPlanQuery();

	if (isLoading) return <Loading />;
	if (error) return <DangerAlert message={error?.message} />;
	if (planList?.length === 0)
		return (
			<NoAvailableSubscriptionPlan message={t('response.no_available_subscription_plans')} />
		);

	return (
		<div className="flex flex-wrap items-center justify-start gap-10">
			{planList?.map((plan, index) => {
				return (
					<PlanItem
						key={index}
						plan={plan}
						locale={locale}
						subscribeStatus={getSubscribeStatus(plan, currentPlan)}
						texts={{
							title: t('plans.title'),
							recommended: t('plans.recommended'),
							save: t('plans.save', {
								value: plan?.discountPercentage,
							}),
							billedMonthly: t('plans.billed_monthly', {
								billingCycle:
									BillingCycle[plan?.billingCycle]?.[locale]?.toLowerCase(),
							}),
							currentPlan: t('plans.current_plan'),
							changePlanButton: t('plans.change_plan_button'),
							confirmPlanButton: t('plans.confirm_plan_button'),
						}}
						onClick={() => router.push(`/subscription/${plan?.planId}`)}
					/>
				);
			})}
		</div>
	);
}

const Loading = () => {
	return (
		<div className="relative h-20 w-full animate-pulse overflow-hidden rounded-lg bg-white shadow-lg" />
	);
};

const NoAvailableSubscriptionPlan = ({ message }) => {
	return (
		<div className="relative w-full overflow-hidden rounded-lg bg-white px-8 py-6 shadow-lg">
			{message}
		</div>
	);
};

const CheckedIcon = () => {
	return (
		<Check className="h-6 w-6 rounded-full bg-[#E0EAEA] stroke-[#1A3C40] stroke-[4px] p-1.5" />
	);
};

const PlanItem = ({ plan, locale, subscribeStatus, texts, onClick }) => {
	return (
		<div className="relative min-h-[420px] w-[300px] overflow-hidden rounded-lg border border-gray-300 shadow-lg">
			<PlanHeader plan={plan} texts={texts} locale={locale} />
			<PlanDetails plan={plan} locale={locale} texts={texts} />
			<PlanFeatures plan={plan} locale={locale} />
			<PlanActionButton subscribeStatus={subscribeStatus} texts={texts} onClick={onClick} />
		</div>
	);
};

const PlanHeader = ({ plan, texts }) => (
	<div className="bg-[#E0EAEA]">
		<div className="absolute left-0 top-0 space-x-1 rounded-br-lg bg-[#1A3C40] px-5 py-1.5 font-bold text-white">
			<span>{texts.title}</span>
			{plan?.isRecommended && <span>({texts.recommended})</span>}
		</div>
	</div>
);

const PlanDetails = ({ plan, locale, texts }) => (
	<div className="relative px-6 pb-6 pt-14">
		<div className="mb-2 w-full truncate text-xl font-bold text-[#1A3C40]">
			{plan?.name?.[locale]}
		</div>
		{plan?.discountPercentage > 0 && (
			<div className="mb-1 flex items-center space-x-2">
				<span className="line-through opacity-50">
					{plan?.display?.symbol}
					{plan?.display?.originalPrice}
				</span>
				<span className="rounded-full bg-[#1A3C40] px-3 py-1 text-xs text-white">
					{texts.save}
				</span>
			</div>
		)}
		<div className="flex w-full items-end truncate font-bold text-[#1A3C40]">
			<span className="text-xl">{plan?.display?.symbol}</span>
			<span className="text-5xl">{plan?.display?.finalPrice}</span>
			<span className="mb-0.5">/{BillingCycle[plan?.billingCycle]?.[locale]}</span>
		</div>
		<div className="w-full truncate text-sm text-[#1A3C40]">
			<span>{plan?.display?.symbol}</span>
			<span>{plan?.display?.finalPrice}</span>&nbsp;
			<span>{texts.billedMonthly}</span>
		</div>
	</div>
);

const PlanFeatures = ({ plan, locale }) => (
	<div className="relative bg-white">
		<div className="space-y-3 p-6">
			{plan?.features?.map((feature, index) => (
				<div key={index} className="flex items-center space-x-3">
					<CheckedIcon />
					<div className="w-full truncate text-sm">{feature?.name?.[locale]}</div>
				</div>
			))}
		</div>
	</div>
);

const PlanActionButton = ({ subscribeStatus, texts, onClick }) => (
	<div className="bg-white p-6 text-center">
		<button
			className="min-w-32 rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-white disabled:opacity-50"
			disabled={subscribeStatus === SubscribeStatus.SUBSCRIBED}
			onClick={onClick}>
			{getSubscribeButtonText(subscribeStatus, texts)}
		</button>
	</div>
);

const getSubscribeStatus = (plan, currentPlan) =>
	currentPlan
		? plan?.planId === currentPlan?.planId
			? SubscribeStatus.SUBSCRIBED
			: SubscribeStatus.ABLE_TO_SUBSCRIBE
		: SubscribeStatus.NO_SUBSCRIBE;

const getSubscribeButtonText = (subscribeStatus, texts) => {
	switch (subscribeStatus) {
		case SubscribeStatus.SUBSCRIBED:
			return texts.currentPlan;
		case SubscribeStatus.ABLE_TO_SUBSCRIBE:
			return texts.changePlanButton;
		case SubscribeStatus.NO_SUBSCRIBE:
		default:
			return texts.confirmPlanButton;
	}
};
