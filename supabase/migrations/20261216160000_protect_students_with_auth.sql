create table public.student_operators (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.student_operators enable row level security;
revoke all on table public.student_operators from public, anon, authenticated;
grant select on table public.student_operators to authenticated;

create policy "Operators can verify their own access"
on public.student_operators for select to authenticated
using (user_id = (select auth.uid()));

alter table public.students enable row level security;
revoke all on table public.students from public, anon, authenticated;
grant select, insert, update, delete on table public.students to authenticated;

create policy "Authorized operators can manage students"
on public.students for all to authenticated
using ((select exists (
  select 1 from public.student_operators where user_id = (select auth.uid())
)))
with check ((select exists (
  select 1 from public.student_operators where user_id = (select auth.uid())
)));
