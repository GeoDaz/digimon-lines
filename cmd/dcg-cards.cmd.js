const fs = require('fs');
const path = require('path');

const SOURCE =
	'https://raw.githubusercontent.com/TakaOtaku/Digimon-Card-App/main/src/assets/cardlists/PreparedDigimonCardsENG.json';
const DEST = path.join(__dirname, '..', 'public', 'json', 'dcg', 'cards.json');
const ALYSION = path.join(__dirname, '..', 'public', 'json', 'alysion', 'cards.json');

const TYPES = {
	Digimon: 'D',
	'Digi-Egg': 'E',
	Tamer: 'T',
	Option: 'O',
	'Digimon/Option': 'D',
};

const level = value => {
	const match = /Lv\.(\d+)/.exec(value || '');
	return match ? Number(match[1]) : 0;
};

const cleanTraits = value =>
	(value || '')
		.split('/')
		.map(trait => trait.trim())
		.filter(trait => trait && trait !== '-')
		.join('/');

const row = (id, name, cardLevel, colors, type, version, traits) => {
	const entry = [id, name, cardLevel, colors, type];
	if (version || traits) entry.push(version || '');
	if (traits) entry.push(traits);
	return entry;
};

const readJson = (file, fallback) =>
	fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : fallback;

const main = async () => {
	const response = await fetch(SOURCE);
	if (!response.ok) throw new Error(`Download failed: ${response.status}`);
	const cards = await response.json();

	const seen = new Set();
	const compact = cards
		.filter(card => card.id && card.name?.english && TYPES[card.cardType])
		.filter(card => !seen.has(card.id) && seen.add(card.id))
		.map(card => {
			const version = (card.version || '').trim();
			return row(
				card.id,
				card.name.english.trim(),
				level(card.cardLv),
				(card.color || '').split('/').filter(Boolean),
				TYPES[card.cardType],
				version !== 'Normal' && version,
				cleanTraits(card.type)
			);
		});

	const alysion = readJson(ALYSION, {});
	const kept = readJson(DEST, [])
		.filter(entry => !seen.has(entry[0]))
		.map(([id, name, cardLevel, colors, type, version, traits]) =>
			row(
				id,
				name,
				cardLevel,
				colors,
				type,
				version,
				traits || cleanTraits(alysion[id]?.traits)
			)
		);
	compact.push(...kept);
	compact.sort(
		(a, b) =>
			a[1].localeCompare(b[1]) || a[0].localeCompare(b[0], 'en', { numeric: true })
	);

	fs.mkdirSync(path.dirname(DEST), { recursive: true });
	fs.writeFileSync(DEST, JSON.stringify(compact));
	console.log(
		`${compact.length} cards (${kept.length} kept from the previous list) -> ${path.relative(process.cwd(), DEST)}`
	);
};

main().catch(error => {
	console.error(error);
	process.exit(1);
});
