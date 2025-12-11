'use client';

import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { FaFilter } from 'react-icons/fa';

import GameCard from './GameCard';

import GameCardRarity from '@/app/_lib/enums/GameCard';
import { useGetUserGameCardQuery } from '@/app/_redux/services/gameApi';

/**
 *
 */
export default function MyGame() {
	const t = useTranslations('MyGamePage');
	const [searchTerm, setSearchTerm] = useState('');
	const [isFilterOpen, setIsFilterOpen] = useState(false);
	const [selectedTypes, setSelectedTypes] = useState([]);
	const rarityOptions = Object.values(GameCardRarity);
	const [selectedRarities, setSelectedRarities] = useState([]); // ✅ Now it's an array

	// Fetch the game cards using RTK Query
	const { data, isLoading, error } = useGetUserGameCardQuery();

	// Extract the game cards from the response
	const cardList = data?.data || [];

	const handleSearch = () => {
		// Search logic (optional)
		// console.log('Searching for:', searchTerm);
	};

	if (isLoading) {
		return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
	}

	if (error) {
		return (
			<div className="flex min-h-screen items-center justify-center text-red-500">
				Error fetching game cards!
			</div>
		);
	}

	return (
		<div className="flex min-h-screen flex-col md:flex-row">
			{/* LEFT COLUMN */}
			<div className="flex-1 p-3">
				{/* Search Section */}
				<div className="mb-4 flex flex-col gap-2 md:flex-row md:justify-between">
					<input
						type="text"
						className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none md:w-[75%]"
						placeholder={t('mygame.Label_search')}
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
					/>
					<button
						onClick={handleSearch}
						className="w-full rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-4 py-2 text-white hover:to-[#14312e] focus:outline-none md:w-[20%]">
						{t(`mygame.Label_search`)}
					</button>
				</div>

				<div className="mb-4 flex items-center justify-between">
					<h1 className="text-lg font-bold">{t(`mygame.heading_game_card`)}</h1>
					<FaFilter
						className="cursor-pointer text-xl text-gray-600 hover:text-gray-800"
						onClick={() => setIsFilterOpen(true)}
					/>
				</div>

				{/* Cards + Plus Box Row */}
				<div className="flex flex-wrap items-stretch gap-4">
					{cardList.map((card) => (
						<div
							key={card.userCardId}
							className="relative aspect-[5/7] w-[45%] overflow-hidden rounded-lg md:w-[18%]">
							<GameCard imageUrl={`/images/main/games/${card.card.image}`} />
						</div>
					))}

					{/* “+” Dashed Box */}
					<div className="relative flex aspect-[5/7] w-[45%] items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-gray-400 text-gray-600 shadow-md md:w-[18%]">
						+
					</div>
				</div>
			</div>

			{/* RIGHT COLUMN */}
			<div className="mt-4 w-full rounded-lg bg-white p-6 md:ml-4 md:mt-0 md:w-[420px]">
				{/* Redeem Input */}
				<h2 className="mb-4 text-lg font-semibold">{t(`mygame.Label_redeem_game_card`)}</h2>
				<div className="mb-6 flex items-center justify-between rounded border border-gray-300 px-3 py-2">
					<input
						type="text"
						placeholder={t('mygame.Label_enter_code')}
						className="flex-1 border-none focus:outline-none"
					/>
					<button className="ml-2 text-2xl text-gray-500 hover:text-gray-700 focus:outline-none">
						&gt;
					</button>
				</div>
				{/* Dividing Line */}
				<div className="my-6 border-t-4 border-gray-200"></div>
				{/* Redemption History */}
				<h3 className="mb-2 font-semibold">{t(`mygame.Label_redemption_histroy`)}</h3>
			</div>

			{/* Render Modal Below */}
			<FilterModal
				isOpen={isFilterOpen}
				onClose={() => setIsFilterOpen(false)}
				selectedTypes={selectedTypes}
				setSelectedTypes={setSelectedTypes}
				selectedRarities={selectedRarities}
				setSelectedRarities={setSelectedRarities}
				rarityOptions={rarityOptions}
				t={t}
			/>
		</div>
	);
}

/**
 *
 * @param root0
 * @param root0.isOpen
 * @param root0.onClose
 * @param root0.selectedTypes
 * @param root0.setSelectedTypes
 * @param root0.selectedRarities
 * @param root0.setSelectedRarities
 * @param root0.rarityOptions
 * @param root0.t
 */
function FilterModal({
	isOpen,
	onClose,
	selectedTypes,
	setSelectedTypes,
	selectedRarities,
	setSelectedRarities,
	rarityOptions,
	t,
}) {
	if (!isOpen) return null;

	const toggleSelection = (list, setList, value) => {
		if (list.includes(value)) {
			setList(list.filter((item) => item !== value));
		} else {
			setList([...list, value]);
		}
	};

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
			<div className="w-[400px] rounded-lg bg-white p-6 shadow-lg">
				<h2 className="mb-4 text-lg font-bold">{t('mygame.Label_filter')}</h2>

				{/* Filter by Rarity */}
				<div className="mt-4">
					<span className="text-sm font-semibold">
						{t('mygame.Label_filter_by_rarity')}
					</span>
					<div className="mt-2 space-y-2">
						{rarityOptions.map(
							(
								rarity // ✅ Now using rarityOptions
							) => (
								<label key={rarity} className="flex items-center gap-2">
									<input
										type="checkbox"
										checked={selectedRarities.includes(rarity)}
										onChange={() =>
											toggleSelection(
												selectedRarities,
												setSelectedRarities,
												rarity
											)
										}
										className="h-4 w-4"
									/>
									{rarity}
								</label>
							)
						)}
					</div>
				</div>

				{/* Buttons */}
				<div className="mt-4 flex justify-end gap-2">
					<button
						className="rounded bg-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-400"
						onClick={onClose}>
						{t('mygame.Label_cancel')}
					</button>
					<button className="rounded bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-4 py-2 text-white">
						{t('mygame.Label_apply')}
					</button>
				</div>
			</div>
		</div>
	);
}
