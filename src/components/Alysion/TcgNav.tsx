import React from 'react';
import { useRouter } from 'next/router';
import Link from '@/components/Link';
import Icon from '@/components/Icon';

const LINKS = [
	{ href: '/alysion', icon: 'trophy-fill', label: 'Alysion Meta' },
	{ href: '/alysion/community', icon: 'people-fill', label: 'Community Decks' },
	{ href: '/alysion/builder', icon: 'plus-lg', label: 'Deck Builder' },
	{ href: '/cards', icon: 'images', label: 'Card Line Builder' },
];

const TcgNav: React.FC = () => {
	const { pathname } = useRouter();
	return (
		<nav className="tcg-nav" aria-label="Digimon TCG">
			{LINKS.filter(link => link.href !== pathname).map(link => (
				<Link
					key={link.href}
					href={link.href}
					className="btn btn-outline-light btn-sm"
				>
					<Icon name={link.icon} /> {link.label}
				</Link>
			))}
		</nav>
	);
};

export default TcgNav;
