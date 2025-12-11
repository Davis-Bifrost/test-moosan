'use client';
import moment from 'moment';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import UnsubscribePlanModal from './UnsubscribePlanModal';

import { DangerAlert } from '@/app/_components/Alerts';
import useModal from '@/app/_lib/hooks/useModal';
import { useGetUserSubscriptionPlanQuery } from '@/app/_redux/services/subscriptionApi';

/**
 * Renders the current subscription plan.
 * @returns {JSX.Element} The rendered current subscription plan.
 */
export default function CurrentPlan() {
	const locale = useLocale();
	const t = useTranslations('SubscriptionPage');

	const { isOpen, openModal, closeModal } = useModal();
	const { data: plan, error, isLoading } = useGetUserSubscriptionPlanQuery();
	// undefined, {
	// refetchOnMountOrArgChange: true,}

	if (isLoading) return <Loading />;
	if (error) return <DangerAlert message={error?.message} />;
	if (!plan) return <UserNoSubscribe message={t('response.user_no_subscribe')} />;

	const displayAmount = !plan.display.symbol
		? `${plan?.amount} ${plan.display.currency}`
		: `${plan.display.symbol}${plan?.amount}`;

	return (
		<div className="relative w-full overflow-hidden rounded-lg bg-white px-8 py-6 shadow-lg">
			<div className="grid grid-flow-row grid-cols-1 gap-10 sm:grid-cols-2">
				<div className="relative">
					<div className="space-y-3">
						<div className="text-xl text-[#1A3C40]">
							{plan?.name?.[locale] ?? 'null'}
						</div>
						<div className="text-2xl font-bold text-[#1A3C40]">
							<span>{t('current_plan.per_month', { amount: displayAmount })}</span>
						</div>
						<div>
							{t('current_plan.due_date', {
								date: moment(plan?.endAt).local().format('YYYY-MM-DD'),
							})}
						</div>
					</div>
				</div>

				{plan?.status === 'ACTIVE' && (
					<div className="flex items-start justify-end">
						<button
							className="min-w-32 rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-white disabled:opacity-50"
							onClick={() => openModal()}>
							{t('current_plan.cancel_plan_button')}
						</button>
					</div>
				)}
			</div>

			{plan?.status === 'CANCELLED' && (
				<div>
					<hr className="mb-3 mt-6" />
					<span className="text-sm">
						{t('current_plan.cancelled', {
							date: moment(plan?.endAt).local().format('YYYY-MM-DD'),
						})}
					</span>
				</div>
			)}

			{plan && <UnsubscribePlanModal isOpen={isOpen} closeModal={closeModal} plan={plan} />}
		</div>
	);
}

const Loading = () => {
	return (
		<div className="relative h-20 w-full animate-pulse overflow-hidden rounded-lg bg-white shadow-lg" />
	);
};

const UserNoSubscribe = ({ message }) => {
	return (
		<div className="relative w-full overflow-hidden rounded-lg bg-white px-8 py-6 shadow-lg">
			{message}
		</div>
	);
};
