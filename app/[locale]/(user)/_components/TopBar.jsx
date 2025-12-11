'use client';
import { ChevronLeft, ShoppingCartIcon, House } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import React, { JSX, useState } from 'react';

import NavigateToRegionButton from '@/app/[locale]/(main)/_components/NavigateToRegionButton';
import MyCart from '@/app/[locale]/(user)/_components/MyCart';
import { Link, useRouter } from '@/app/_i18n/routing';
import { useGetCartQuery } from '@/app/_redux/services/cartApi';

/**
 * Renders the top bar component.
 * @returns {JSX.Element} The rendered top bar component.
 */
export default function TopBar() {
	const router = useRouter();
	const locale = useLocale();
	const pathname = usePathname();
	const isChildPage = pathname.split('/').length > 4;

	const [isCartHovered, setIsCartHovered] = useState(false);

	const { data: cartData } = useGetCartQuery({ limit: 5, offset: 0, locale: locale });
	const cartCount = cartData?.totalCount || 0;

	return (
		<div className="flex h-28 items-center justify-between bg-[#E0EAEA] px-5 xl:fixed xl:top-0 xl:z-20 xl:w-10/12 xl:px-10">
			<div className="relative">
				{isChildPage && (
					<button onClick={() => router.back()}>
						<div className="rounded-full bg-white p-2">
							<ChevronLeft className="h-5 w-5 text-green-800" />
						</div>
					</button>
				)}
			</div>

			<div className="relative flex justify-end">
				<div className="relative flex items-center space-x-5">
					<Link href={'/'} className="block rounded-full bg-white p-2">
						<House className="h-5 w-5 text-green-800" />
					</Link>

					<NavigateToRegionButton />

					{/* Cart Icon and Content */}
					<div
						className="relative inline-flex"
						// onMouseEnter={() => setIsCartHovered(true)}
						// onMouseLeave={() => setIsCartHovered(false)}
						onClick={() => router.push('/cart')}>
						<div className="cursor-pointer rounded-full bg-white p-2">
							<ShoppingCartIcon className="h-5 w-5 text-green-700" />
							{/* Cart Count Badge */}
							{cartCount > 0 && (
								<span className="absolute -right-2 -top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white opacity-90">
									{cartCount}
								</span>
							)}
						</div>

						{/* Cart Dropdown Content */}
						{/* {isCartHovered && (
							<div
								className="absolute right-0 z-20 mt-8 w-80 rounded-md bg-white shadow-lg"
								aria-labelledby="hs-dropdown-cart">
								<MyCart />
							</div>
						)} */}
					</div>

					{/* <div className="cursor-pointer rounded-full bg-white p-2">
						<Bell className="h-5 w-5 text-green-800" />
					</div> */}
				</div>
			</div>
		</div>
	);
}
