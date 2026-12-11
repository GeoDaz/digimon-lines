import React, { useState } from 'react';
import { GetStaticProps } from 'next';
import { Button, Modal } from 'react-bootstrap';
import Layout from '@/components/Layout';
import TcgNav from '@/components/Alysion/TcgNav';
import Link from '@/components/Link';
import Icon from '@/components/Icon';
import AlysionColors from '@/components/Alysion/AlysionColors';
import CardImage from '@/components/Cards/CardImage';
import { cardImageUrl } from '@/functions/dcgCards';
import {
	AlysionCard,
	AlysionDeckSummary,
	AlysionTournament,
	formatAlysionDate,
	getAlysionDeckSummaries,
	getAlysionRestricted,
	getAlysionTournaments,
	getAlysionUpdated,
	placeLabel,
	TIER_LABELS,
} from '@/functions/alysion';

interface Props {
	decks: AlysionDeckSummary[];
	restricted: AlysionCard[];
	tournaments: AlysionTournament[];
	updated: string;
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
	props: {
		decks: getAlysionDeckSummaries(),
		restricted: getAlysionRestricted(),
		tournaments: getAlysionTournaments(),
		updated: getAlysionUpdated(),
	},
});

const PageAlysion: React.FC<Props> = ({ decks, restricted, tournaments, updated }) => {
	const [showRestricted, setShowRestricted] = useState(false);
	const tiers = decks
		.map(deck => deck.tier)
		.filter((tier, index, list) => list.indexOf(tier) === index)
		.sort((a, b) => a - b);
	return (
		<Layout
			noGoBack
			title="Digimon Alysion meta"
			metatitle="Digimon Alysion tier list and top decks"
			metadescription="The strongest decks of Digimon Alysion, the Digimon Card Game app, ranked by tier with full decklists, key cards and strategy."
			metaimg="alysion.jpg"
		>
			<TcgNav />
			<p className="alysion-intro">
				The best decks of the Digimon Alysion app, with full decklists to build
				your own. This tier list follows the Game8 ranking, and the latest
				tournament results are listed below: Alysion just launched, so expect it
				to move. Last update: {formatAlysionDate(updated)}.
			</p>
			<div className="alysion-links">
				<Button
					variant="outline-warning"
					size="sm"
					onClick={() => setShowRestricted(true)}
				>
					<Icon name="slash-circle" /> Restricted cards
				</Button>
			</div>
			{tiers.map(tier => (
				<section key={tier} className="alysion-tier alysion-panel">
					<h2 className={`alysion-tier-title alysion-tier-${tier}`}>
						{TIER_LABELS[tier] || `Tier ${tier}`}
					</h2>
					<div className="alysion-deck-grid">
						{decks
							.filter(deck => deck.tier === tier)
							.map(deck =>
								deck.source ? (
									<a
										key={deck.slug}
										href={deck.source}
										target="_blank"
										rel="noopener noreferrer nofollow"
										className="alysion-deck-tile"
										title="Decklist not available yet: see the deck on Game8"
									>
										<span className="alysion-deck-tile-covers">
											{deck.covers.map(card => (
												<CardImage
													key={card.id}
													src={cardImageUrl(card.id)}
													name={card.name}
													code={card.id}
												/>
											))}
										</span>
										<span className="alysion-deck-tile-name">
											{deck.name}
										</span>
										<span className="alysion-deck-tile-meta">
											<AlysionColors colors={deck.colors} />{' '}
											{deck.style}
										</span>
									</a>
								) : (
									<Link
										key={deck.slug}
										href={`/alysion/decks/${deck.slug}`}
										className="alysion-deck-tile"
									>
										<span className="alysion-deck-tile-covers">
											{deck.covers.map(card => (
												<CardImage
													key={card.id}
													src={cardImageUrl(card.id)}
													name={card.name}
													code={card.id}
												/>
											))}
										</span>
										<span className="alysion-deck-tile-name">
											{deck.name}
										</span>
										<span className="alysion-deck-tile-meta">
											<AlysionColors colors={deck.colors} />{' '}
											{deck.style}
										</span>
									</Link>
								)
							)}
					</div>
				</section>
			))}
			{tournaments.length > 0 && (
				<section className="alysion-panel">
					<h2 className="alysion-section-title">Recent tournaments</h2>
					{tournaments.map(event => (
						<div key={event.slug} className="alysion-event">
							<h3 className="alysion-event-title">{event.name}</h3>
							<p className="alysion-event-meta">
								{formatAlysionDate(event.date)} · {event.players} players
								· {event.rounds} rounds · {event.format} ·{' '}
								<a
									href={event.source}
									target="_blank"
									rel="noopener noreferrer nofollow"
								>
									Standings
								</a>
							</p>
							<div className="alysion-deck-grid">
								{event.results.map(result => (
									<Link
										key={result.slug}
										href={`/alysion/tournaments/${result.slug}`}
										className="alysion-deck-tile"
									>
										<span className="alysion-deck-tile-covers">
											<CardImage
												src={cardImageUrl(result.cover)}
												name={result.coverName}
												code={result.cover}
											/>
										</span>
										<span className="alysion-deck-tile-name">
											{result.name}
										</span>
										<span className="alysion-deck-tile-meta">
											<AlysionColors colors={result.colors} />{' '}
											{placeLabel(result.place)} · {result.player}
											{result.record && ` · ${result.record}`}
										</span>
									</Link>
								))}
							</div>
						</div>
					))}
				</section>
			)}
			<Modal show={showRestricted} onHide={() => setShowRestricted(false)} centered>
				<Modal.Header closeButton>
					<Modal.Title>Restricted cards</Modal.Title>
				</Modal.Header>
				<Modal.Body>
					<p className="alysion-intro">
						The official Alysion list limits these cards to one copy per deck.
						No card is banned for now.
					</p>
					<div className="alysion-key-cards">
						{restricted.map(card => (
							<figure key={card.id} className="alysion-card">
								<span className="alysion-card-media">
									<CardImage
										src={cardImageUrl(card.id)}
										name={card.name}
										code={card.id}
									/>
									<span className="alysion-card-count">×1</span>
								</span>
								<figcaption>
									{card.name}
									<small>{card.id}</small>
								</figcaption>
							</figure>
						))}
					</div>
				</Modal.Body>
			</Modal>
			<p className="alysion-credits">
				Decklists gathered from community guides such as Game8 and from the Egman
				Events tournament database. Digimon Card Game card images © Bandai.
				Fan-made site, not affiliated with Bandai.
			</p>
		</Layout>
	);
};

export default PageAlysion;
