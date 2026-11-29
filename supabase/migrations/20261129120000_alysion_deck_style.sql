alter table public.alysion_decks
	add column style text check (
		style is null or style in ('Aggro', 'Midrange', 'Control', 'Combo', 'Ramp')
	);

grant insert (style), update (style) on public.alysion_decks to authenticated;
