'use client';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import React, { useState, useImperativeHandle, forwardRef } from 'react';

import CardPack2 from '../../game/_components/CardPack2';

import { DangerAlert } from '@/app/_components/Alerts';
import { SubmitButton } from '@/app/_components/Buttons';
import { OrderStatus } from '@/app/_lib/enums/OrderStatus';
import { cn } from '@/app/_lib/utils';
import { useGenerateGameCardMutation } from '@/app/_redux/services/gameApi';
import { useUpdateOrderMutation } from '@/app/_redux/services/purchaseApi';

const OrderReceivedModal = ({ orderId }, ref) => {
	const t = useTranslations('PurchasePage');
	const router = useRouter();
	const [showModal, setShowModal] = useState(false);
	const [showCardDraw, setShowCardDraw] = useState(false);
	const [gameCards, setGameCards] = useState([]);

	useImperativeHandle(ref, () => ({
		open: () => setShowModal(true),
		close: () => {
			setShowModal(false);
			reset();
		},
		toggle: () => setShowModal((prev) => !prev),
	}));

	const [updateOrder, { isLoading, error, reset }] = useUpdateOrderMutation();
	const [generateGameCard] = useGenerateGameCardMutation();

	const handleOrderReceived = async () => {
		try {
			// 1. Mark the order as completed
			await updateOrder({
				orderId,
				orderStatus: OrderStatus.ORDER_COMPLETED,
			}).unwrap();

			// 2. Fetch multiple random cards
			const cardResponse = await generateGameCard({
				count: 6,
				obtainFrom: 'ORDER',
			}).unwrap();

			// 3. Store them in state
			setGameCards(cardResponse.data);

			// 4. Close the first modal; show the card pack
			ref?.current?.close();
			setShowCardDraw(true);
		} catch (err) {
			console.error(err);
		}
	};

	// Close the card draw modal
	const closeDrawCardModal = () => {
		setShowCardDraw(false);
		// If you want to redirect or refresh purchase list
		router.push('/purchase?listType=COMPLETED');
	};

	return (
		<>
			{/* Order Received Modal */}
			<dialog id="order_received_modal" className={cn('modal', { 'modal-open': showModal })}>
				<div className="modal-box rounded-lg bg-white">
					<h2>{t('order_received_modal.content')}</h2>

					<div className="mt-8">
						{!!error && <DangerAlert className="mb-3" message={error?.message} />}

						<div className="flex items-center justify-end space-x-3">
							<button
								className="flex min-h-10 min-w-28 items-center justify-center rounded-lg px-6 py-2.5 text-black opacity-95 hover:bg-gradient-to-r hover:from-[#417D7A] hover:to-[#1A3C40] hover:text-white hover:opacity-100"
								onClick={() => ref?.current?.close()}>
								{t('order_received_modal.cancel_button')}
							</button>

							<SubmitButton
								className="flex min-h-10 min-w-28 items-center justify-center rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-white opacity-95 hover:opacity-100"
								isLoading={isLoading}
								onClick={handleOrderReceived}
								buttonText={t('order_received_modal.confirm_button')}
							/>
						</div>
					</div>
				</div>
			</dialog>

			{/* Draw the Card Modal */}
			{/* <dialog id="draw_card_modal" className={cn('modal', { 'modal-open': showCardDraw })}>
				<div className="modal-box h-[100vh] w-full max-w-3xl rounded-lg bg-white">
					<h2 className="text-center text-2xl font-bold">Card Pack</h2>

					{gameCards.length > 0 && (
						<div>
							<CardPack2 cards={gameCards} />
						</div>
					)}

					<div className="flex items-center justify-end">
						<button
							className="flex min-h-10 min-w-28 items-center justify-center rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-white opacity-95 hover:opacity-100"
							onClick={closeDrawCardModal}>
							Close
						</button>
					</div>
				</div>
			</dialog> */}

			<dialog
				id="draw_card_modal"
				className={cn('modal', { 'modal-open': showCardDraw })}
				style={{
					backgroundColor: 'rgba(0, 0, 0, 0.8)',
					marginLeft: 0,
				}}>
				<div
					className="modal-box relative flex h-auto w-full max-w-[80vw] flex-col items-center justify-center overflow-hidden"
					style={{
						boxShadow: '0 0 0px 0px rgba(0, 0, 0, 0.5)',
					}}>
					{/* Header Container */}
					<div className="flex w-full justify-end">
						{/* Close Button */}
						<button
							onClick={closeDrawCardModal}
							className="mr-60 flex h-8 w-8 items-center justify-center rounded-full bg-gray-500 text-2xl font-bold text-white hover:bg-gray-400 hover:text-gray-100">
							×
						</button>
					</div>

					{/* Only CardPack2 Component */}
					{gameCards.length > 0 && <CardPack2 cards={gameCards} />}
				</div>
			</dialog>
		</>
	);
};

export default forwardRef(OrderReceivedModal);
