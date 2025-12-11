import { CircleCheckBig } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import { cn } from '@/app/_lib/utils';

/**
 * General success Modal Box.
 * @param root0
 * @param root0.isOpen
 * @param root0.closeModalBox
 * @param root0.message
 * @returns {JSX.Element} JSX Component.
 */
export default function ModalBox({ isOpen, closeModalBox, message }) {
	const t = useTranslations('AccountPage');

	return (
		<dialog id="global-modal-box" className={cn('modal !mt-0', { 'modal-open': isOpen })}>
			<div className="modal-box relative rounded-lg bg-white px-10 pb-16 pt-10">
				<div className="relative flex items-center justify-center pb-5 pt-10">
					<div className="text-center">
						<CircleCheckBig size={64} className="mx-auto mb-5 text-green-400" />
						<div className="mb-10">{message}</div>

						<button className="underline" onClick={closeModalBox}>
							{t('login_security.pin.close_button')}
						</button>
					</div>
				</div>
			</div>
		</dialog>
	);
}
