import React from 'react';
import { useRouter } from 'next/router';
import { Button } from 'react-bootstrap';
import Icon from '@/components/Icon';
import { DeckEntry } from '@/functions/alysionCards';
import { startDraftFrom } from '@/functions/alysionDraft';

interface Props {
	title: string;
	origin: string;
	entries: DeckEntry[];
	colors: string[];
	cover: string | null;
	style?: string | null;
}

const EditInBuilderButton: React.FC<Props> = ({
	title,
	origin,
	entries,
	colors,
	cover,
	style,
}) => {
	const router = useRouter();

	const handleClick = () => {
		const started = startDraftFrom({
			entries,
			title,
			description: '',
			style: style || '',
			colors,
			cover,
			wins: 0,
			losses: 0,
			bestRank: '',
			isPublic: true,
			origin,
		});
		if (started) router.push('/alysion/builder');
	};

	return (
		<Button variant="outline-light" onClick={handleClick}>
			<Icon name="pencil-square" /> Edit in the deck builder
		</Button>
	);
};

export default EditInBuilderButton;
