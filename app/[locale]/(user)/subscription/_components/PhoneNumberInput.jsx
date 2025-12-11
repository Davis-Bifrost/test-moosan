import { useLocale, useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { Controller } from 'react-hook-form';

import countries from '@/app/_data/countries.json';
import { cca2, phoneNumber } from '@/app/_lib/validation/addressSchema';

/**
 * Phone number input component.
 *
 * @param {Object} props - The component props.
 * @param {string} props.label - The label for the input.
 * @param {Function} props.register - The register function from react-hook-form.
 * @param {Object} props.control - The control object from react-hook-form.
 // * @param {Function} props.getValues - The getValues function from react-hook-form.
 * @param {Object} props.errors - The errors object from react-hook-form.
 * @param {string} props.defaultIdd - The idd for the phone number.
 * @return {JSX.Element} The rendered component.
 */
export default function PhoneNumberInput({
	label,
	register,
	control,
	// getValues,
	errors,
	defaultIdd,
}) {
	const locale = useLocale();
	const t = useTranslations('AuthenticationPage');

	const [selectedIdd, setSelectedIdd] = useState(defaultIdd || '');

	const handleSelectChange = (cca2) => {
		const selectedIdd = countries.find((item) => item.cca2 === cca2)?.idd;
		setSelectedIdd(`+${selectedIdd}`);
	};

	return (
		<div>
			<label className="mb-1 block text-sm text-gray-500">{label}</label>
			<div className="relative">
				<input
					type={'tel'}
					maxLength={15}
					className="block w-full rounded-lg border-gray-200 px-4 py-3 ps-32 text-sm shadow-sm focus:z-10 focus:border-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:opacity-50"
					placeholder={t('phone_number.placeholder')}
					{...register(phoneNumber)}
				/>

				<div className="absolute inset-y-0 start-0 flex items-center ps-px">
					<div className="hs-dropdown relative inline-flex border-b-0 border-l-0 border-r-[1px] border-t-0 border-r-gray-200">
						<button
							id="hs-dropdown-default"
							type="button"
							className="hs-dropdown-toggle inline-flex w-[110px] items-center gap-x-2 rounded-lg px-2 py-3 text-sm disabled:pointer-events-none disabled:opacity-50">
							<div className="w-[70px]">{selectedIdd}</div>
							<div className="w-6">
								<svg
									className="h-4 w-4 hs-dropdown-open:rotate-180"
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round">
									<path d="m6 9 6 6 6-6" />
								</svg>
							</div>
						</button>

						<Controller
							name={cca2}
							control={control}
							render={({ field: { onChange } }) => (
								<div
									className="hs-dropdown-menu duration z-10 mt-2 hidden max-h-80 min-w-[15rem] overflow-hidden overflow-y-scroll rounded-lg bg-white p-2 opacity-0 shadow-md transition-[opacity,margin] before:absolute before:-top-4 before:start-0 before:h-4 before:w-full after:absolute after:-bottom-4 after:start-0 after:h-4 after:w-full hs-dropdown-open:opacity-100"
									aria-labelledby="hs-dropdown-default">
									{countries.map((item, index) => (
										<button
											key={index}
											type="button"
											className="flex w-full items-center space-x-3.5 rounded-lg px-3 py-2 text-sm hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
											onClick={() => {
												onChange(item?.cca2);
												handleSelectChange(item?.cca2);
											}}>
											<div className="mt-1 w-5">{item?.flag}</div>
											<div className="w-12 text-left">+{item?.idd}</div>
											<div>{item?.name?.translation?.[locale]}</div>
										</button>
									))}
								</div>
							)}
						/>
					</div>
				</div>
			</div>

			<div className="form-input-error space-y-1">
				<span>{errors[cca2]?.message}</span>
				<span>{errors[phoneNumber]?.message}</span>
			</div>
		</div>
	);
}
