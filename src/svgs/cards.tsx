import React from 'react';

const Cards = (props: React.SVGProps<SVGSVGElement>) => (
	<svg
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
		{...props}
	>
		<rect
			x="3"
			y="6"
			width="11"
			height="15"
			rx="2"
			transform="rotate(-12 8.5 13.5)"
		/>
		<rect
			x="10"
			y="3"
			width="11"
			height="15"
			rx="2"
			transform="rotate(10 15.5 10.5)"
		/>
	</svg>
);

export default Cards;
