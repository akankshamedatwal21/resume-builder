-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  created_at timestamptz default now() not null
);

-- Resumes table
create table public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null default 'Untitled Resume',
  slug text unique not null,
  is_public boolean default false not null,
  template_id text not null default 'classic',
  personal_info jsonb default '{}'::jsonb not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Resume sections table
create table public.resume_sections (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid references public.resumes(id) on delete cascade not null,
  section_type text not null,
  title text not null,
  order_index integer not null default 0,
  content jsonb default '[]'::jsonb not null,
  created_at timestamptz default now() not null
);

-- Indexes
create index resumes_user_id_idx on public.resumes(user_id);
create index resumes_slug_idx on public.resumes(slug);
create index resume_sections_resume_id_idx on public.resume_sections(resume_id);
create index resume_sections_order_idx on public.resume_sections(resume_id, order_index);

-- Auto-update updated_at on resumes
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger resumes_updated_at
  before update on public.resumes
  for each row execute function update_updated_at();

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.resumes enable row level security;
alter table public.resume_sections enable row level security;

-- Profiles policies
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Resumes policies
create policy "Users can CRUD own resumes"
  on public.resumes for all using (auth.uid() = user_id);

create policy "Public resumes are viewable by anyone"
  on public.resumes for select using (is_public = true);

-- Resume sections policies
create policy "Users can CRUD own resume sections"
  on public.resume_sections for all
  using (
    exists (
      select 1 from public.resumes
      where resumes.id = resume_sections.resume_id
      and resumes.user_id = auth.uid()
    )
  );

create policy "Public resume sections are viewable by anyone"
  on public.resume_sections for select
  using (
    exists (
      select 1 from public.resumes
      where resumes.id = resume_sections.resume_id
      and resumes.is_public = true
    )
  );
