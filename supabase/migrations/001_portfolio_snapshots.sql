-- Cervi Capital: rascunho de migração. Aplicar somente em projeto de teste
-- e validar isolamento de contas antes de qualquer migração real.
begin;
create table if not exists public.portfolio_snapshots (
  user_id uuid primary key references auth.users(id) on delete cascade,
  snapshot jsonb not null check (jsonb_typeof(snapshot) = 'object'),
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now()
);
alter table public.portfolio_snapshots enable row level security;
revoke all on public.portfolio_snapshots from public, anon, authenticated;
grant select on public.portfolio_snapshots to authenticated;
create policy "Somente titular consulta carteira"
on public.portfolio_snapshots for select to authenticated
using ((select auth.uid()) = user_id);

-- Escrita somente por RPC autenticada; revisão evita sobrescrita concorrente.
-- Nenhum ID de usuário é aceito do navegador.
create or replace function public.save_own_portfolio(
  p_snapshot jsonb, p_expected_revision bigint
) returns bigint
language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_revision bigint;
begin
  if v_user is null then
    raise exception using errcode = '42501', message = 'Autenticação necessária';
  end if;
  if p_snapshot is null or jsonb_typeof(p_snapshot) is distinct from 'object'
     or jsonb_typeof(p_snapshot->'ativos') is distinct from 'array'
     or octet_length(p_snapshot::text) > 2000000
     or p_expected_revision is null or p_expected_revision < 0 then
    raise exception using errcode = '22023', message = 'Carteira ou revisão inválida';
  end if;
  if p_expected_revision = 0 then
    insert into public.portfolio_snapshots (user_id,snapshot)
      values (v_user,p_snapshot)
      on conflict (user_id) do nothing
      returning revision into v_revision;
  else
    update public.portfolio_snapshots
      set snapshot=p_snapshot, revision=revision+1, updated_at=now()
      where user_id=v_user and revision=p_expected_revision
      returning revision into v_revision;
  end if;
  if v_revision is null then
    raise exception using errcode = '40001', message = 'Carteira atualizada em outra sessão; recarregue antes de salvar';
  end if;
  return v_revision;
end;
$$;
revoke all on function public.save_own_portfolio(jsonb,bigint) from public, anon, authenticated;
grant execute on function public.save_own_portfolio(jsonb,bigint) to authenticated;
commit;
