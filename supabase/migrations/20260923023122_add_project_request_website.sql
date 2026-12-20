alter table public.project_requests
add column website text
check (website is null or char_length(website) <= 500);

comment on column public.project_requests.website is
  'Optional website or existing project URL supplied with the inquiry.';
