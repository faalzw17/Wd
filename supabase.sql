create table public.ucapan (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (char_length(trim(nama)) between 2 and 60),
  pesan text not null check (char_length(trim(pesan)) between 3 and 500),
  hadir boolean not null,
  created_at timestamptz not null default now()
);
alter table public.ucapan enable row level security;
-- Tamu hanya boleh membaca dan menambah, tidak bisa mengubah/menghapus.
create policy "baca ucapan" on public.ucapan for select to anon using (true);
create policy "kirim ucapan" on public.ucapan for insert to anon with check (true);
grant select, insert on public.ucapan to anon;
