import React from 'react';
import Digivice from '@/svgs/digivice';
import Pokeball from '@/svgs/pokeball';
import Millennium from '@/svgs/millennium';
import Slime from '@/svgs/slime';

export type LicenceKey = 'digimon' | 'pokemon' | 'yugioh' | 'dragonquest';

export interface LicenceNavItem {
	label: string;
	href?: string;
	items?: LicenceNavItem[];
}

export interface Licence {
	key: LicenceKey;
	label: string;
	Svg: React.FC<React.SVGProps<SVGSVGElement>>;
	href: string;
	external?: boolean;
	expand: 'lg' | 'xl' | 'xxl';
	items: LicenceNavItem[];
}

export const LICENCES: Licence[] = [
	{
		key: 'digimon',
		label: 'Digimon',
		Svg: Digivice,
		href: '/',
		expand: 'xxl',
		items: [
			{ href: '/build', label: 'Builder' },
			{ href: '/community', label: 'Community Lines' },
			{
				label: 'TCG',
				items: [
					{ href: '/alysion', label: 'Alysion Meta' },
					{ href: '/cards', label: 'Card Line Builder' },
					{ href: '/alysion/community', label: 'Community Decks' },
				],
			},
			{
				label: 'Games',
				items: [
					{ href: '/games/dsts', label: 'Digimon Story: Time Stranger' },
					{
						href: '/games/dscs',
						label: "Digimon Story: Cyber Sleuth & Hacker's Memory",
					},
				],
			},
			{ href: '/lines', label: 'Families Lines' },
			{ href: '/groups', label: 'Groups' },
			{ href: '/list', label: 'Digimon List' },
			{ href: '/vbs', label: 'Virtual Pets' },
		],
	},
	{
		key: 'pokemon',
		label: 'Pokémon',
		Svg: Pokeball,
		href: '/pokemon',
		expand: 'lg',
		items: [
			{ href: '/build/pokemon', label: 'Builder' },
			{ href: '/pokemon/cards', label: 'Card Line Builder' },
			{ href: '/community/pokemon', label: 'Community' },
		],
	},
	{
		key: 'yugioh',
		label: 'Yu-Gi-Oh!',
		Svg: Millennium,
		href: '/yugioh',
		expand: 'lg',
		items: [
			{ href: '/yugioh/randomizer', label: 'Deck Randomizer' },
			{ href: '/yugioh/cards', label: 'Card Line Builder' },
			{ href: '/build/yugioh', label: 'Steps Builder' },
		],
	},
	{
		key: 'dragonquest',
		label: 'Dragon Quest',
		Svg: Slime,
		href: 'https://dragon-quest-synth.com',
		external: true,
		expand: 'lg',
		items: [],
	},
];

const LICENCE_PATHS: [LicenceKey, RegExp][] = [
	['pokemon', /^\/(build\/|community\/)?pokemon(\/|$)/],
	['yugioh', /^\/(build\/|community\/)?yugioh(\/|$)/],
];

const NEUTRAL_PATH = /^\/(profile|my-lines|privacy|terms|admin|404|_error)(\/|$)/;

export const licenceFromPath = (pathname: string): LicenceKey | undefined => {
	if (NEUTRAL_PATH.test(pathname)) return undefined;
	return LICENCE_PATHS.find(([, regex]) => regex.test(pathname))?.[0] ?? 'digimon';
};

export const isLicenceKey = (value: unknown): value is LicenceKey =>
	LICENCES.some(licence => licence.key === value && !licence.external);

export const getLicence = (key: LicenceKey): Licence =>
	LICENCES.find(licence => licence.key === key) ?? LICENCES[0];
