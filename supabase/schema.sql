-- Supabase SQL Editor mein is file ko poora run karein.
create extension if not exists pgcrypto;
create table if not exists public.weddings (
 id uuid primary key, groom_name text not null default 'دولہے کا نام',
 groom_father text not null default 'دولہے کے والد کا نام',
 bride_name text not null default 'دلہن کا نام', bride_father text not null default 'دلہن کے والد کا نام',
 host_family text not null default 'میزبان خاندان', invitation_title text not null default 'دعوتِ ولیمہ',
 intro_text text not null default 'نہایت مسرت کے ساتھ آپ کو ہماری خوشیوں میں شرکت کی دعوت دی جاتی ہے۔',
 closing_text text not null default 'آپ کی تشریف آوری ہمارے لیے باعثِ مسرت ہوگی۔',
 venue text not null default 'تقریب کا مقام یہاں درج کریں', map_url text not null default '',
 contact_phone text not null default '', cover_title text not null default 'دعوت نامہ', created_at timestamptz default now()
);
create table if not exists public.events (
 id uuid primary key default gen_random_uuid(), wedding_id uuid not null references public.weddings(id) on delete cascade,
 title text not null, event_date text default '', event_time text default '', venue text default '',
 map_url text default '', notes text default '', sort_order integer default 0, created_at timestamptz default now()
);
create table if not exists public.guests (
 id uuid primary key default gen_random_uuid(), wedding_id uuid not null references public.weddings(id) on delete cascade,
 display_name text not null, family_name text default '', personal_message text default '',
 token text not null unique, created_at timestamptz default now()
);
insert into public.weddings(id) values('11111111-1111-4111-8111-111111111111') on conflict(id) do nothing;
alter table public.weddings enable row level security;
alter table public.events enable row level security;
alter table public.guests enable row level security;
drop policy if exists "signed in manage weddings" on public.weddings;
create policy "signed in manage weddings" on public.weddings for all to authenticated using(true) with check(true);
drop policy if exists "signed in manage events" on public.events;
create policy "signed in manage events" on public.events for all to authenticated using(true) with check(true);
drop policy if exists "signed in manage guests" on public.guests;
create policy "signed in manage guests" on public.guests for all to authenticated using(true) with check(true);
create or replace function public.get_public_invitation(p_token text) returns jsonb
language sql security definer set search_path=public as $$
 select jsonb_build_object('guest',to_jsonb(g),'wedding',to_jsonb(w),
 'events',coalesce((select jsonb_agg(to_jsonb(e) order by e.sort_order,e.created_at) from public.events e where e.wedding_id=w.id),'[]'::jsonb))
 from public.guests g join public.weddings w on w.id=g.wedding_id where g.token=p_token limit 1;
$$;
revoke all on function public.get_public_invitation(text) from public;
grant execute on function public.get_public_invitation(text) to anon,authenticated;
