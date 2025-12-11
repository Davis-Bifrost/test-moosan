// 'use client';

// import { usePathname, useRouter } from 'next/navigation';
// import { useState } from 'react';

// import { OrderSelectionList } from './OrderSelectionList';

// import { SubmitButton } from '@/app/components/Buttons';
// import { saveLocalData } from '@/app/helpers/localStorageHelper';
// import { getOrderDetailsLink, OrderStatus } from '@/app/_lib/enums/OrderStatus';
// import { useGetOrderDetailsQuery } from '@/app/_redux/services/purchaseApi';

// export function OrderRequestSelection({ lng, type }) {
// 	const router = useRouter();
// 	const path = usePathname();

// 	const getOrderId = () => {
// 		const pathname = path.split('/');
// 		const orderId = parseInt(pathname[pathname.length - 1]);
// 		return orderId;
// 	};
// 	const { data: orderData, isSuccess } = useGetOrderDetailsQuery({
// 		orderId: getOrderId(),
// 	});
// 	const [selectedOrderItems, setSelectedOrderItems] = useState({
// 		data: [],
// 		allSelected: false,
// 	});

// 	const selectItems = id => {
// 		setSelectedOrderItems(prevState => {
// 			return {
// 				data: [...prevState.data, orderData.OrderItems.find(o => o.orderItemId === id)],
// 				allSelected: prevState.data.length + 1 === orderData.OrderItems.length,
// 			};
// 		});
// 	};

// 	const checkIfItemSelected = id => {
// 		const selected = selectedOrderItems.data.findIndex(o => o.orderItemId === id);
// 		return selected > -1;
// 	};

// 	const deselectItems = id => {
// 		setSelectedOrderItems(prevState => {
// 			const targetIndex = prevState.data.findIndex(o => o.orderItemId === id);
// 			return {
// 				data: [
// 					...prevState.data.slice(0, targetIndex),
// 					...prevState.data.slice(targetIndex + 1),
// 				],
// 				allSelected: prevState.data.length + 1 === orderData.OrderItems.length,
// 			};
// 		});
// 	};

// 	const selectAllItems = () => {
// 		setSelectedOrderItems(prevState => {
// 			return {
// 				data: orderData.OrderItems,
// 				allSelected: true,
// 			};
// 		});
// 	};

// 	const deselectAllItems = () => {
// 		setSelectedOrderItems(prevState => {
// 			return {
// 				data: [],
// 				allSelected: false,
// 			};
// 		});
// 	};

// 	const handleContinue = e => {
// 		e.preventDefault();
// 		saveLocalData(
// 			'replace-refund-data',
// 			JSON.stringify({ orderItems: selectedOrderItems.data, addressId: orderData.addressId })
// 		);
// 		if (type === 'refund') {
// 			router.push(
// 				`/${lng}${getOrderDetailsLink(getOrderId(), OrderStatus.order_refund_confirmation)}`
// 			);
// 		} else if (type === 'replacement') {
// 			router.push(
// 				`/${lng}${getOrderDetailsLink(
// 					getOrderId(),
// 					OrderStatus.order_replacement_confirmation
// 				)}`
// 			);
// 		}
// 	};

// 	console.log(selectedOrderItems);
// 	if (isSuccess) {
// 		return (
// 			<div>
// 				<form>
// 					<div className="w-full overflow-auto">
// 						<OrderSelectionList
// 							orderData={orderData}
// 							lng={lng}
// 							selectItems={selectItems}
// 							deselectItems={deselectItems}
// 							checkIfItemSelected={checkIfItemSelected}
// 						/>
// 					</div>
// 					<div className="flex flex-wrap items-center justify-between border-t-2 border-[rgba(0,0,0,0.1)] p-5 pb-0">
// 						<div className="mb-4 flex items-center sm:mb-0">
// 							<input
// 								type="checkbox"
// 								onClick={() => {
// 									selectedOrderItems.allSelected
// 										? deselectAllItems()
// 										: selectAllItems();
// 								}}
// 								checked={selectedOrderItems.allSelected}
// 							/>
// 							<label className="text-dark-green ml-2">Select All</label>
// 						</div>
// 						{selectedOrderItems.data.length > 0 ? (
// 							<SubmitButton buttonText="Continue" onClick={e => handleContinue(e)} />
// 						) : (
// 							''
// 						)}
// 					</div>
// 				</form>
// 			</div>
// 		);
// 	}
// }
