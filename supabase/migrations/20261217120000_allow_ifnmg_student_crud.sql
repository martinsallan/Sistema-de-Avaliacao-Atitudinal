create function public.can_manage_students()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.student_operators where user_id = (select auth.uid())
  ) or exists (
    select 1
    from auth.identities
    where user_id = (select auth.uid())
      and provider = 'google'
      and identity_data -> 'email_verified' = 'true'::jsonb
      and lower(identity_data ->> 'email') ~ '^[^@]+@aluno[.]ifnmg[.]edu[.]br$'
      and identity_data #>> '{custom_claims,hd}' in ('aluno.ifnmg.edu.br', 'ifnmg.edu.br')
  );
$$;

revoke all on function public.can_manage_students() from public, anon, authenticated;
grant execute on function public.can_manage_students() to authenticated;

alter policy "Authorized operators can manage students"
on public.students
using ((select public.can_manage_students()))
with check ((select public.can_manage_students()));
