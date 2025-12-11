'use client';

import Error from 'next/error';
import React from 'react';

/**
 * Renders the NotFoundPage component.
 * @return {JSX.Element} The rendered NotFoundPage component.
 */
export default function NotFound() {
	return (
		<html lang="en">
			<body>
				<Error statusCode={404} />
			</body>
		</html>
	);
}
