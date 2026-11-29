import { DeckEntry } from '@/functions/alysionCards';

export interface DeckDraft {
	entries: DeckEntry[];
	title: string;
	description: string;
	style?: string;
	colors: string[] | null;
	cover: string | null;
	wins: number;
	losses: number;
	bestRank: string;
	isPublic: boolean;
	origin?: string;
}

export const NEW_DRAFT = 'new';

const key = (id: string) => `alysion-deck-draft:${id}`;

export const isDraftEmpty = (draft: DeckDraft | null) =>
	!draft || (!draft.entries.length && !draft.title.trim() && !draft.description.trim());

export const readDraft = (id: string): DeckDraft | null => {
	try {
		const raw = window.localStorage.getItem(key(id));
		if (!raw) return null;
		const draft = JSON.parse(raw) as DeckDraft;
		return Array.isArray(draft.entries) ? draft : null;
	} catch {
		return null;
	}
};

export const writeDraft = (id: string, draft: DeckDraft) => {
	try {
		if (isDraftEmpty(draft)) window.localStorage.removeItem(key(id));
		else window.localStorage.setItem(key(id), JSON.stringify(draft));
	} catch {
		return;
	}
};

export const clearDraft = (id: string) => {
	try {
		window.localStorage.removeItem(key(id));
	} catch {
		return;
	}
};

export const startDraftFrom = (draft: DeckDraft): boolean => {
	const current = readDraft(NEW_DRAFT);
	if (
		!isDraftEmpty(current) &&
		!window.confirm(
			'Replace the deck you are building in the deck builder with this one?'
		)
	) {
		return false;
	}
	writeDraft(NEW_DRAFT, draft);
	return true;
};
