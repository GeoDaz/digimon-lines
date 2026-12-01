import React from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';
import { Badge } from 'react-bootstrap';
import Layout from '@/components/Layout';
import TcgNav from '@/components/Alysion/TcgNav';
import Link from '@/components/Link';
import Icon from '@/components/Icon';
import AlysionColors from '@/components/Alysion/AlysionColors';
import AlysionDecklist from '@/components/Alysion/AlysionDecklist';
import CopyDecklistButton from '@/components/Alysion/CopyDecklistButton';
import EditInBuilderButton from '@/components/Alysion/EditInBuilderButton';
import { cardImageUrl } from '@/functions/dcgCards';
import { countCards } from '@/functions/alysionCards';
import {
	AlysionTournamentDeck,
	formatAlysionDate,
	getAlysionTournamentDeck,
	getAlysionTournamentSlugs,
	placeLabel,
} from '@/functions/alysion';

interface Props {
	deck: AlysionTournamentDeck;
}

export const getStaticPaths: GetStaticPaths = async () => ({
	paths: getAlysionTournamentSlugs().map(slug => ({ params: { slug } })),
	fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
	const deck = getAlysionTournamentDeck(String(params?.slug || ''));
	return deck ? { props: { deck } } : { notFound: true };
};

const PageAlysionTournamentDeck: React.FC<Props> = ({ deck }) => {
	const title = `${deck.name} by ${deck.player}`;
	const result = `${placeLabel(deck.place)} at ${deck.event.name}`;
	return (
		<Layout
			title={title}
			metatitle={`${title} - Digimon Alysion tournament deck`}
			metadescription={`${deck.name} decklist played by ${deck.player} in Digimon Alysion: ${result} (${deck.event.players} players${deck.record ? `, ${deck.record}` : ''}).`}
			metaimg={cardImageUrl(deck.cover)}
		>
			<TcgNav />
			<section className="alysion-panel">
				<div className="alysion-deck-head">
					<Badge bg="secondary" className="alysion-place-badge">
						{placeLabel(deck.place)}
					</Badge>
					<AlysionColors colors={deck.colors} />
					{deck.record && <span>{deck.record}</span>}
					<Link href="/alysion" className="ms-auto">
						<Icon name="list-ol" /> Tier list
					</Link>
				</div>
				<p className="alysion-summary">
					{deck.player} played this list at {deck.event.name} on{' '}
					{formatAlysionDate(deck.event.date)}: {deck.event.players} players,{' '}
					{deck.event.rounds} rounds, {deck.event.format} format.
					{deck.deck && (
						<>
							{' '}
							See the{' '}
							<Link href={`/alysion/decks/${deck.deck}`}>
								archetype in the tier list
							</Link>{' '}
							for its strategy and key cards.
						</>
					)}
				</p>
			</section>

			<section className="alysion-panel">
				<div className="alysion-decklist-head">
					<h2 className="alysion-section-title">
						Decklist{' '}
						<small>
							{countCards(deck.cards.filter(card => card.type !== 'E'))}{' '}
							cards
						</small>
					</h2>
					<div className="alysion-decklist-actions">
						<EditInBuilderButton
							title={deck.name}
							origin={title}
							entries={deck.cards.map(card => [card.id, card.count])}
							colors={deck.colors}
							cover={deck.cover}
						/>
						<CopyDecklistButton cards={deck.cards} />
					</div>
				</div>
				<AlysionDecklist cards={deck.cards} />
			</section>

			<p className="alysion-credits">
				Results from{' '}
				<a
					href={deck.event.source}
					target="_blank"
					rel="noopener noreferrer nofollow"
				>
					the event standings
				</a>
				, decklist gathered by the Egman Events deck database. Digimon Card Game
				card images © Bandai. Fan-made site, not affiliated with Bandai.
			</p>
		</Layout>
	);
};

export default PageAlysionTournamentDeck;
