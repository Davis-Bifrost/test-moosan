import React from 'react';

/**
 * Generate metadata for the wallet page.
 * @param {Object} options - The options object.
 * @param {Object} options.params - The parameters object.
 * @param {string} options.params.locale - The locale.
 * @return {Object} The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'WalletPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Renders the PointsPage component.
 * @return {JSX.Element} The rendered component.
 */
export default async function PointsPage() {
	return (
		<>
			<div className="space-y-7">
				<div className="relative col-span-1 2xl:col-span-9">
					<div className="space-y-1">
						<h1 className="text-3xl font-bold text-[#1A3C40]">Welcome to MOOSAN.</h1>
						<h2 className="text-xl text-[#1A3C40]">Hello Jenny, welcome back!</h2>
					</div>
				</div>
				<div className="w-full rounded-xl bg-white px-12 py-7 xl:w-2/3">
					<div className="text-dark-green flex flex-row divide-x-2">
						<div className="pr-14 font-bold">
							<div className="inline-flex w-full space-x-2 text-xl">
								<span className="bg-light-green rounded-lg p-2">
									<svg
										width="16px"
										height="16px"
										viewBox="0 0 24 24"
										fill="none"
										xmlns="http://www.w3.org/2000/svg">
										<rect
											width="24"
											height="24"
											transform="matrix(4.37114e-08 -1 -1 -4.37114e-08 24 24)"
											fill="none"
										/>
										<path
											fillRule="evenodd"
											clipRule="evenodd"
											d="M11.0137 2.76683C11.379 1.89022 12.6208 1.89022 12.9861 2.76683L14.9102 7.38462C15.0654 7.75726 15.4295 8 15.8332 8H20.893C21.8234 8 22.2893 9.12483 21.6314 9.78268L17.5391 13.875C17.2823 14.1318 17.185 14.5076 17.2847 14.8568L18.9076 20.5369C19.1816 21.496 18.1122 22.2767 17.2822 21.7234L12.5546 18.5716C12.2187 18.3477 11.7811 18.3477 11.4452 18.5717L6.72544 21.7182C5.89284 22.2732 4.81988 21.49 5.09479 20.5279L6.71509 14.8568C6.81486 14.5076 6.71747 14.1318 6.46068 13.875L2.38859 9.8029C1.72328 9.13758 2.19448 8 3.13538 8H8.16658C8.57028 8 8.93438 7.75726 9.08965 7.38462L11.0137 2.76683Z"
											fill="#7F9395"
										/>
									</svg>
								</span>
								<span>Points</span>
							</div>
							<div className="text-5xl">-455</div>
						</div>
						<div className="flex items-center px-10">
							<div className="font-medium">
								<div className="inline-flex items-center text-lg text-green-500">
									<svg
										width="16px"
										height="16px"
										viewBox="0 0 24 24"
										fill="none"
										xmlns="http://www.w3.org/2000/svg">
										<path
											d="M12 2C6.49 2 2 6.49 2 12C2 17.51 6.49 22 12 22C17.51 22 22 17.51 22 12C22 6.49 17.51 2 12 2ZM16.78 9.7L11.11 15.37C10.97 15.51 10.78 15.59 10.58 15.59C10.38 15.59 10.19 15.51 10.05 15.37L7.22 12.54C6.93 12.25 6.93 11.77 7.22 11.48C7.51 11.19 7.99 11.19 8.28 11.48L10.58 13.78L15.72 8.64C16.01 8.35 16.49 8.35 16.78 8.64C17.07 8.93 17.07 9.4 16.78 9.7Z"
											fill="#22C55E"
										/>
									</svg>
									<p className="pl-2">Successful</p>
								</div>
								<p className="text-base">Completed Time 01-02-2023 11:21</p>
							</div>
						</div>
					</div>
				</div>
				<div className="w-full rounded-xl bg-white xl:w-2/3">
					<div className="flex w-full flex-col justify-between px-12 py-7 pb-10">
						<span className="text-dark-green pb-10 text-2xl font-bold">
							Order Details
						</span>
						<div className="space-y-5">
							<div>
								<p className="text-sm font-medium text-gray-400">Transaction SN</p>
								<p className="text-dark-green text-lg font-semibold">
									AHSBFNF21455
								</p>
							</div>
							<div>
								<p className="text-sm font-medium text-gray-400">Order SN</p>
								<p className="text-dark-green text-lg font-semibold">
									1245629047045
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
