'use client';
import { useTranslations } from 'next-intl';
import { QRCodeCanvas } from 'qrcode.react';
import React, { useState, useCallback, useRef } from 'react';

import { getURL } from '@/app/_lib/utils';

/**
 * Renders the Invitation component.
 *
 * @param {Object} props - The component props.
 * @param {string} props.username - The username.
 * @return {JSX.Element} The rendered Invitation component.
 */
export default function Invitation({ username }) {
	const t = useTranslations('DashboardPage');

	const qrcodeRef = useRef();
	const referralLink = getURL(`/signup?referralCode=${username}`);

	const [isCopied, setIsCopied] = useState(false);
	const copyToClipboard = useCallback(() => {
		navigator.clipboard.writeText(referralLink).then(() => {
			setIsCopied(true);
			setTimeout(() => setIsCopied(false), 3000);
		});
	}, [referralLink]);

	const downloadQrCode = useCallback(() => {
		const canvas = qrcodeRef.current.children[0];
		if (!canvas) return;

		const pngUrl = canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream');
		const downloadLink = document.createElement('a');
		downloadLink.href = pngUrl;
		downloadLink.download = `moosan-referral-${username}.png`;
		document.body.appendChild(downloadLink);
		downloadLink.click();
		document.body.removeChild(downloadLink);
	}, [username]);

	return (
		<div className="relative">
			<h2 className="text-lg font-bold text-[#1A3C40]">{t('invitation.title')}</h2>

			<div className="mt-2.5 grid grid-flow-row grid-cols-1 gap-5 sm:grid-cols-2">
				<div className="relative">
					<button
						onClick={copyToClipboard}
						className="w-full rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] py-2.5 text-xs text-white">
						{isCopied ? t('invitation.copied') : t('invitation.copy_link_button')}
					</button>
				</div>

				<div className="relative">
					<div ref={qrcodeRef}>
						<QRCodeCanvas
							id={'referralQrCode'}
							value={referralLink}
							level={'H'}
							marginSize={4}
							imageSettings={{
								src: '/icons/moosan.png',
								height: 24,
								width: 24,
								excavate: true,
							}}
							className="hidden"
						/>
					</div>

					<button
						className="w-full rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] py-2.5 text-xs text-white"
						onClick={() => downloadQrCode()}>
						{t('invitation.download_qr_button')}
					</button>
				</div>
			</div>
		</div>
	);
}
