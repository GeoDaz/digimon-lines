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
	ownDeckId?: string;
}

const EditInBuilderButton: React.FC<Props> = ({
	title,
	origin,
	entries,
	colors,
	cover,
	style,
	ownDeckId,
}) => {
	const router = useRouter();

	const handleClick = () => {
		if (ownDeckId) {
			router.push(`/alysion/builder?id=${ownDeckId}`);
			return;
		}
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
		<Button variant="primary" onClick={handleClick}>
			<Icon name="pencil-square" /> Edit in the deck builder
		</Button>
	);
};

export default EditInBuilderButton;
