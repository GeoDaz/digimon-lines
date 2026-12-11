create policy "alysion_decks_delete_by_admin"
	on public.alysion_decks for delete to authenticated
	using (private.is_admin());
