import React from 'react';
import Image from 'next/image';
import Layout from '@/components/Layout';
import Link from '@/components/Link';
import Icon from '@/components/Icon';

const FAN_CARDS = [
	'Dark Magician',
	'Blue-Eyes White Dragon',
	'Ash Blossom & Joyous Spring',
	'Red-Eyes Black Dragon',
];

const PageYugioh: React.FC = () => (
	<Layout
		noTitle
		title="Yu-Gi-Oh! Deck Randomizer"
		metatitle="Yu-Gi-Oh! deck randomizer and card tools"
		metadescription="Get a random Yu-Gi-Oh! deck built from the most played cards, draw your combos step by step, or line up your favorite cards on a colorful picture."
		metaimg="yugioh.png"
		className="home"
	>
		<section className="home-hero">
			<div className="home-hero-text">
				<h1 className="home-title">
					Your next <span className="home-title-accent">Yu-Gi-Oh! deck</span>, randomized
				</h1>
				<p className="home-lead">
					Out of deck ideas? Pick a format and how consistent it should be: the Deck
					Randomizer builds a deck from the most played cards, ready to export.
				</p>
				<ul className="home-checks">
					<li>
						<Icon name="check2" />
						Master Duel, TCG and OCG formats
					</li>
					<li>
						<Icon name="check2" />
						From full randomness to a consistent deck
					</li>
					<li>
						<Icon name="check2" />
						Export your deck as a .ydk file
					</li>
				</ul>
				<div className="home-actions mt-4">
					<Link href="/yugioh/randomizer" className="btn btn-primary btn-lg">
						<Icon name="shuffle" /> Randomize a deck
					</Link>
				</div>
			</div>
			<Link
				href="/yugioh/randomizer"
				className="home-hero-visual home-alysion-cards home-yugioh-cards"
			>
				{FAN_CARDS.map(name => (
					<span key={name} className="home-alysion-card" title={name}>
						<Image
							src={`/api/yugioh-card/name/${encodeURIComponent(name)}`}
							alt={name}
							width={260}
							height={379}
							priority
						/>
					</span>
				))}
			</Link>
		</section>

		<section className="home-feature">
			<div className="home-feature-text">
				<p className="home-kicker">
					<Icon name="images" /> Card lines
				</p>
				<h2 className="home-feature-title">Show off your cards</h2>
				<p>
					Line up your favorite cards, from a single combo to a whole deck, on a colorful
					background, then download the picture.
				</p>
				<ul className="home-checks">
					<li>
						<Icon name="check2" />
						Search every card by name, alternative arts included
					</li>
					<li>
						<Icon name="check2" />
						Background colors from the card frames, a custom gradient or your own image
					</li>
					<li>
						<Icon name="check2" />
						Add your custom cards from a URL or an upload
					</li>
				</ul>
				<div className="home-actions mt-4">
					<Link href="/yugioh/cards" className="btn btn-outline-light">
						Open the card line maker <Icon name="arrow-right" />
					</Link>
				</div>
			</div>
			<div className="home-feature-text">
				<p className="home-kicker">
					<Icon name="diagram-3" /> Steps Builder
				</p>
				<h2 className="home-feature-title">Draw your combos</h2>
				<p>
					Place your cards from the deck to the hand, the field and the graveyard, link
					each step, then export or share your combo.
				</p>
				<ul className="home-checks">
					<li>
						<Icon name="check2" />
						Every card searchable by name
					</li>
					<li>
						<Icon name="check2" />
						Arrows between each step of the combo
					</li>
					<li>
						<Icon name="check2" />
						Export as a picture or share a link
					</li>
				</ul>
				<div className="home-actions mt-4">
					<Link href="/build/yugioh" className="btn btn-outline-light">
						Open the Steps Builder <Icon name="arrow-right" />
					</Link>
				</div>
			</div>
		</section>

		<section className="home-cta">
			<h2>Ready for a new deck?</h2>
			<p>One click is enough, and you can reroll as many times as you want.</p>
			<div className="home-cta-actions">
				<Link href="/yugioh/randomizer" className="btn btn-primary btn-lg">
					<Icon name="shuffle" /> Randomize a deck
				</Link>
			</div>
		</section>
	</Layout>
);

export default PageYugioh;
