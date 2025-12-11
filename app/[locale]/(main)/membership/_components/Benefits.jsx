import { getTranslations } from 'next-intl/server';
import React from 'react';

/**
 * Renders the membership benefits section.
 * @return {JSX.Element} The rendered JSX element.
 */
export default async function MembershipBenefits() {
	const t = await getTranslations('MainMembershipPage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-[#00F3A0]">
			<div className="container relative mx-auto px-10 py-32">
				<div className="grid grid-flow-row grid-cols-1 place-items-center gap-6 text-black md:grid-cols-2 xl:grid-cols-4">
					<div data-aos="fade-up">
						<BenefitItem
							icon={<TransparencyIcon />}
							title={t('benefits.transparency.title')}
							description={t('benefits.transparency.description')}
						/>
					</div>

					<div data-aos="fade-up">
						<BenefitItem
							icon={<QualityIcon />}
							title={t('benefits.quality.title')}
							description={t('benefits.quality.description')}
						/>
					</div>

					<div data-aos="fade-up">
						<BenefitItem
							icon={<AffordableIcon />}
							title={t('benefits.affordable.title')}
							description={t('benefits.affordable.description')}
						/>
					</div>

					<div data-aos="fade-up">
						<BenefitItem
							icon={<ExclusivityIcon />}
							title={t('benefits.exclusivity.title')}
							description={t('benefits.exclusivity.description')}
						/>
					</div>
				</div>
			</div>
		</section>
	);
}

/**
 * A membership item for the memberships section.
 * @param {string} icon - Icon source.
 * @param {string} title - Item title.
 * @param {string} description - Item description.
 * @return {JSX.Element} A item component.
 */
const BenefitItem = ({ icon, title, description }) => {
	return (
		<div className="relative h-[300px] p-5">
			<div className="relative mx-auto h-[60px] w-[60px]">{icon}</div>

			<div className="mt-10 text-center">
				<h2 className="text-2xl font-semibold">{title}</h2>
				<h3 className="mt-5">{description}</h3>
			</div>
		</div>
	);
};

const TransparencyIcon = () => {
	return (
		<svg
			preserveAspectRatio="xMidYMid meet"
			data-bbox="42.5 20 115 160"
			viewBox="42.5 20 115 160"
			height="60"
			width="60"
			xmlns="http://www.w3.org/2000/svg"
			data-type="shape"
			role="presentation"
			aria-hidden="true"
			aria-label="">
			<g>
				<path d="M137.133 180H62.867c-11.23 0-20.367-9.162-20.367-20.423V40.423C42.5 29.162 51.637 20 62.867 20h74.266c11.23 0 20.367 9.162 20.367 20.423v119.153c0 11.262-9.137 20.424-20.367 20.424zM62.867 31.058c-5.151 0-9.34 4.202-9.34 9.365v119.153c0 5.164 4.189 9.365 9.34 9.365h74.266c5.151 0 9.34-4.202 9.34-9.365V40.423c0-5.164-4.189-9.365-9.34-9.365H62.867z"></path>
				<path d="M100.074 150.212c-3.046 0-5.551-2.475-5.551-5.529s2.433-5.529 5.478-5.529h.073c3.046 0 5.514 2.475 5.514 5.529s-2.468 5.529-5.514 5.529z"></path>
			</g>
		</svg>
	);
};

const QualityIcon = () => {
	return (
		<svg
			preserveAspectRatio="xMidYMid meet"
			data-bbox="37 25 125 150.002"
			viewBox="37 25 125 150.002"
			height="60"
			width="60"
			xmlns="http://www.w3.org/2000/svg"
			data-type="shape"
			role="presentation"
			aria-hidden="true"
			aria-label="">
			<g>
				<path
					d="M94.642 25.977a12.54 12.54 0 0 1 9.725.008l49.991 21.059A12.486 12.486 0 0 1 162 58.552v43.492c0 25.833-14.975 49.466-39.075 61.675l-17.317 9.683a12.542 12.542 0 0 1-6.108 1.6 12.49 12.49 0 0 1-6.1-1.6h-.008l-17.467-9.758C51.975 151.51 37 127.877 37 102.044V58.552c0-5.025 3-9.542 7.642-11.508l50-21.067Zm6.483 7.683a4.06 4.06 0 0 0-3.242-.008L47.875 54.727a4.145 4.145 0 0 0-2.542 3.825v43.492c0 22.675 13.225 43.458 34.517 54.241l17.608 9.842c1.259.7 2.825.7 4.092 0l17.45-9.758c21.442-10.867 34.667-31.65 34.667-54.325V58.552c0-1.675-1-3.175-2.542-3.825l-50-21.067Zm-5.353 35.317c1.4-2.833 6.05-2.833 7.459 0l6.791 13.667 15.092 2.233a4.186 4.186 0 0 1 3.35 2.833 4.17 4.17 0 0 1-1.05 4.259l-10.892 10.683 2.534 15.05a4.14 4.14 0 0 1-1.659 4.058c-.725.534-1.583.8-2.45.8a4.16 4.16 0 0 1-1.925-.475l-13.525-7.05-13.516 7.05a4.184 4.184 0 0 1-4.383-.325 4.172 4.172 0 0 1-1.659-4.058l2.534-15.05L71.58 91.969a4.146 4.146 0 0 1-1.042-4.259 4.162 4.162 0 0 1 3.35-2.833l15.092-2.233 6.791-13.667Zm3.725 11.217-4.025 8.108a4.154 4.154 0 0 1-3.124 2.258l-8.95 1.334 6.466 6.341a4.193 4.193 0 0 1 1.192 3.659l-1.508 8.933 8.025-4.192a4.17 4.17 0 0 1 1.925-.475c.666 0 1.324.159 1.933.475l8.016 4.192-1.5-8.933a4.146 4.146 0 0 1 1.192-3.659l6.458-6.341-8.949-1.334a4.14 4.14 0 0 1-3.117-2.258l-4.034-8.108Z"
					fillRule="evenodd"></path>
			</g>
		</svg>
	);
};

const AffordableIcon = () => {
	return (
		<svg
			preserveAspectRatio="xMidYMid meet"
			data-bbox="19.999 30.001 160.001 140"
			viewBox="19.999 30.001 160.001 140"
			height="60"
			width="60"
			xmlns="http://www.w3.org/2000/svg"
			data-type="shape"
			role="presentation"
			aria-hidden="true"
			aria-label="">
			<g>
				<path d="M99.988 170a4.72 4.72 0 0 1-3.339-1.375l-63.68-63.338c-17.293-17.2-17.293-45.185 0-62.385 17.293-17.196 45.428-17.2 62.721 0l4.298 4.273 4.296-4.273c17.309-17.206 45.442-17.198 62.723 0l.012.012c8.374 8.333 12.985 19.409 12.981 31.191-.002 11.781-4.617 22.854-12.993 31.181l-63.68 63.338A4.714 4.714 0 0 1 99.988 170zM64.329 39.392c-8.937 0-17.876 3.383-24.681 10.152-13.61 13.538-13.61 35.563 0 49.1l60.341 60.017 60.341-60.017c6.593-6.554 10.225-15.27 10.227-24.543.002-9.271-3.626-17.989-10.215-24.545l-.012-.012c-13.602-13.538-35.746-13.542-49.353-.014l-7.649 7.608a4.739 4.739 0 0 1-6.678 0l-7.637-7.594c-6.806-6.769-15.745-10.152-24.684-10.152z"></path>
			</g>
		</svg>
	);
};

const ExclusivityIcon = () => {
	return (
		<svg
			preserveAspectRatio="xMidYMid meet"
			data-bbox="20 24 159.999 152"
			viewBox="20 24 159.999 152"
			height="60"
			width="60"
			xmlns="http://www.w3.org/2000/svg"
			data-type="shape"
			role="presentation"
			aria-hidden="true"
			aria-label="">
			<g>
				<path d="M146.703 176a4.448 4.448 0 0 1-2.062-.507L100 152.109l-44.641 23.384a4.444 4.444 0 0 1-4.666-.336 4.402 4.402 0 0 1-1.761-4.314l8.525-49.504L21.339 86.3a4.397 4.397 0 0 1-1.123-4.521 4.424 4.424 0 0 1 3.573-3.005l49.916-7.27L96.029 26.46C96.775 24.953 98.315 24 100 24s3.225.953 3.971 2.46l22.323 45.045 49.916 7.27a4.422 4.422 0 0 1 3.573 3.005 4.397 4.397 0 0 1-1.123 4.521l-36.118 35.039 8.525 49.504a4.402 4.402 0 0 1-1.761 4.314 4.447 4.447 0 0 1-2.603.842zM100 142.712c.708 0 1.416.17 2.062.507l38.757 20.302-7.4-42.978a4.395 4.395 0 0 1 1.274-3.906l31.361-30.425-43.343-6.312a4.424 4.424 0 0 1-3.331-2.412L100 38.379 80.619 77.488a4.424 4.424 0 0 1-3.331 2.412l-43.344 6.311 31.361 30.425a4.397 4.397 0 0 1 1.274 3.906l-7.4 42.978 38.757-20.302a4.483 4.483 0 0 1 2.064-.506z"></path>
			</g>
		</svg>
	);
};
