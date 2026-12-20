create table public.project_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 3 and 255),
  company text check (company is null or char_length(company) <= 150),
  project_type text not null check (
    project_type in (
      'Website',
      'Mobile App',
      'SaaS',
      'AI Agent',
      'Automation',
      'Ecommerce',
      'Fix Existing Project',
      'Other'
    )
  ),
  description text not null check (char_length(description) between 20 and 5000),
  budget text check (
    budget is null or budget in (
      'Under $500',
      '$500–$1,000',
      '$1,000–$3,000',
      '$3,000–$5,000',
      '$5,000+'
    )
  ),
  timeline text check (
    timeline is null or timeline in ('ASAP', '2–4 weeks', '1–3 months', '3+ months', 'Flexible')
  ),
  status text not null default 'new' check (status in ('new', 'reviewing', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.project_requests enable row level security;

revoke all on table public.project_requests from anon, authenticated;
grant insert on table public.project_requests to anon, authenticated;

create policy "Public visitors can submit project requests"
on public.project_requests
for insert
to anon, authenticated
with check (status = 'new');

comment on table public.project_requests is
  'Private project inquiries submitted through the Xpert Studio website.';
