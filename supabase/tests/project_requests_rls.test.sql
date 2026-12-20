begin;
select plan(8);

select has_column(
  'public',
  'project_requests',
  'website',
  'project requests include the optional website field'
);

select ok(
  has_table_privilege('anon', 'public.project_requests', 'insert'),
  'anon can insert project requests'
);

select ok(
  not has_table_privilege('anon', 'public.project_requests', 'select,update,delete'),
  'anon cannot read, update or delete project requests'
);

select ok(
  has_table_privilege('authenticated', 'public.project_requests', 'insert'),
  'authenticated visitors can insert project requests'
);

set local role anon;

select lives_ok(
  $$insert into public.project_requests (name, email, project_type, description)
    values ('Test Client', 'client@example.com', 'Website', 'A sufficiently detailed test project description.')$$,
  'anon can submit a valid request'
);

select throws_ok(
  $$select * from public.project_requests$$,
  '42501',
  null,
  'anon cannot read submitted requests'
);

select throws_ok(
  $$insert into public.project_requests (name, email, project_type, description, status)
    values ('Test Client', 'client@example.com', 'Website', 'A sufficiently detailed test project description.', 'reviewing')$$,
  '42501',
  null,
  'anon cannot create a request with a privileged status'
);

reset role;
set local role authenticated;

select lives_ok(
  $$insert into public.project_requests (name, email, project_type, description)
    values ('Signed In Client', 'signed-in@example.com', 'Automation', 'A valid authenticated project request description.')$$,
  'authenticated visitors can submit a valid request'
);

select * from finish();
rollback;
