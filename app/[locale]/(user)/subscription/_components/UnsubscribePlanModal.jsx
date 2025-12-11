import { CircleX, CircleCheck, LoaderCircle } from 'lucide-react';
import moment from 'moment';
import { useLocale, useTranslations } from 'next-intl';
import React, { useState } from 'react';

import { DangerAlert } from '@/app/_components/Alerts';
import { BillingCycle } from '@/app/_lib/enums/BillingCycle';
import { cn } from '@/app/_lib/utils';
import { ExceptionError } from '@/app/_lib/utils/exceptions';
import { useUnsubscribePlanMutation } from '@/app/_redux/services/subscriptionApi';

/**
 * UnsubscribePlanModal component.
 *
 * @param {boolean} isOpen - Whether the modal is open or not.
 * @param {function} closeModal - Function to close the modal.
 * @param {object} plan - The plan object.
 * @return {JSX.Element} - The UnsubscribePlanModal component.
 */
export default function UnsubscribePlanModal({ isOpen, closeModal, plan }) {
	const locale = useLocale();
	const t = useTranslations('SubscriptionPage');

	const [isLoading, setIsLoading] = useState(false);
	const [errorMutation, setErrorMutation] = useState(null);
	const [unsubscribePlan] = useUnsubscribePlanMutation();

	if (!isOpen) return null;

	const handleUnsubscribePlan = async () => {
		setIsLoading(true);
		setErrorMutation(null);

		try {
			await unsubscribePlan().unwrap();
			closeModal();
		} catch (error) {
			setErrorMutation(new ExceptionError(error));
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<dialog id="subscribe-plan-modal" className={cn('modal !mt-0', { 'modal-open': isOpen })}>
			<div className="modal-box relative rounded-lg bg-white p-0">
				<div className="flex items-center justify-end">
					<button className="mr-3.5 mt-4" onClick={closeModal}>
						<CircleX />
					</button>
				</div>

				<div className="relative px-10 py-8 pt-6">
					<h2 className="text-2xl font-bold">{t('unsubscribe_plan.title')}</h2>

					<div className="mb-14 mt-10">
						<div className="uppercase">{t('unsubscribe_plan.current_plan')}</div>

						<hr className="my-3" />

						<h3 className="text-xl font-semibold">{plan?.name?.[locale]}</h3>
						<div className="mt-1 text-xl font-medium">
							<span>{plan?.currencySymbol}</span>
							<span>{plan?.amount.toFixed(2)}</span>
							<span>/</span>
							<span>{BillingCycle[plan?.billingCycle]?.[locale]}</span>
						</div>
						<div className="mt-5 space-y-3">
							{plan?.features?.map((feature, index) => {
								return (
									<div key={index} className="flex items-center space-x-2">
										<CircleCheck size={20} />
										<span>{feature?.name?.[locale]}</span>
									</div>
								);
							})}
						</div>

						<p className="mt-6">
							{t('unsubscribe_plan.description', {
								date: moment(plan?.endAt).local().format('YYYY-MM-DD'),
							})}
						</p>
					</div>

					<div className="relative space-y-3">
						<button
							className="flex w-full justify-center rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-5 py-2.5 text-white shadow disabled:opacity-50"
							disabled={isLoading}
							onClick={() => handleUnsubscribePlan()}>
							{!isLoading ? (
								t('unsubscribe_plan.cancel_plan_button')
							) : (
								<LoaderCircle className="animate-spin" />
							)}
						</button>

						<button
							className="w-full rounded-md border bg-gradient-to-r px-5 py-2.5 text-black shadow"
							onClick={closeModal}>
							{t('unsubscribe_plan.cancel_button')}
						</button>
					</div>

					{errorMutation && (
						<DangerAlert className={'mt-8'} message={errorMutation?.message} />
					)}
				</div>
			</div>
		</dialog>
	);
}
