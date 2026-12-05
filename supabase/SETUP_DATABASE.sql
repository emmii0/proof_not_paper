-- Run in a NEW Supabase project, in SQL Editor. Non-destructive on the expected schema.
begin;
create table if not exists public.challenges (
 id uuid primary key default gen_random_uuid(),
 title text not null check (char_length(title) between 1 and 120),
 industry text not null check (char_length(industry) between 1 and 80),
 instructions text not null check (char_length(instructions) between 1 and 4000),
 expected_output text not null check (char_length(expected_output) between 1 and 1000),
 rubric_criteria jsonb not null check (jsonb_typeof(rubric_criteria)='array' and jsonb_array_length(rubric_criteria) between 3 and 4),
 employer_key_hash text not null check (employer_key_hash ~ '^[a-f0-9]{64}$'),
 status text not null default 'published' check (status in ('published','closed')),
 created_at timestamptz not null default now(),
 published_at timestamptz not null default now()
);
create table if not exists public.submissions (
 id uuid primary key default gen_random_uuid(),
 challenge_id uuid not null references public.challenges(id) on delete cascade,
 candidate_label text check (char_length(candidate_label)<=80),
 response text not null check (char_length(response) between 1 and 10000),
 submitted_at timestamptz not null default now()
);
create table if not exists public.reviews (
 id uuid primary key default gen_random_uuid(),
 submission_id uuid not null unique references public.submissions(id) on delete cascade,
 criterion_results jsonb not null check (jsonb_typeof(criterion_results)='object'),
 feedback text check (char_length(feedback)<=2000),
 reviewed_at timestamptz not null default now()
);
create index if not exists submissions_challenge_time_idx on public.submissions(challenge_id,submitted_at);
alter table public.challenges enable row level security;
alter table public.submissions enable row level security;
alter table public.reviews enable row level security;
revoke all on table public.challenges,public.submissions,public.reviews from public,anon,authenticated;
grant usage on schema public to service_role;
grant select,insert,update,delete on table public.challenges,public.submissions,public.reviews to service_role;
notify pgrst, 'reload schema';
commit;
