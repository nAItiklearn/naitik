create table if not exists public.scrapbook_doodles (
  id uuid primary key default gen_random_uuid(),
  artist text not null check (char_length(btrim(artist)) between 2 and 32),
  image_path text not null unique,
  created_at timestamptz not null default now()
);

alter table public.scrapbook_doodles enable row level security;
revoke all on public.scrapbook_doodles from anon, authenticated;
grant select, insert on public.scrapbook_doodles to anon;

drop policy if exists "Anyone can read scrapbook doodles" on public.scrapbook_doodles;
create policy "Anyone can read scrapbook doodles"
  on public.scrapbook_doodles for select to anon
  using (true);

drop policy if exists "Anyone can add scrapbook doodles" on public.scrapbook_doodles;
create policy "Anyone can add scrapbook doodles"
  on public.scrapbook_doodles for insert to anon
  with check (
    char_length(btrim(artist)) between 2 and 32
    and image_path ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.png$'
  );

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
    and not exists (
      select 1
      from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'scrapbook_doodles'
    )
  then
    alter publication supabase_realtime add table public.scrapbook_doodles;
  end if;
end
$$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('scrapbook-doodles', 'scrapbook-doodles', true, 524288, array['image/png'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Anyone can upload scrapbook doodles" on storage.objects;
create policy "Anyone can upload scrapbook doodles"
  on storage.objects for insert to anon
  with check (
    bucket_id = 'scrapbook-doodles'
    and name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.png$'
  );
