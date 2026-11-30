-- Disposable SQL acceptance only (SMC-a). The third learning path 'smc'; rolls back.
begin;
create function pg_temp.sp_ok(v boolean,label text) returns void language plpgsql as $$begin if v is distinct from true then raise exception 'SMC path assertion: %',label;end if;end$$;
create function pg_temp.sp_def(p text) returns text language sql as $$select pg_get_functiondef(p::regprocedure)$$;

select pg_temp.sp_ok(pg_get_constraintdef(oid) like '%''forex''%''crypto''%''smc''%','items accept the three paths')
  from pg_constraint where conrelid='pipstart_editorial_private.items'::regclass and conname='items_learning_path_check';
select pg_temp.sp_ok(pg_temp.sp_def(p) like '%p_learning_path not in (''forex'',''crypto'',''smc'')%'
  and pg_temp.sp_def(p) not like '%not in (''forex'',''crypto'')%',p||' accepts smc')
  from unnest(array['public.pipstart_editorial_create(text,text,text,text,jsonb,text)',
                    'pipstart_editorial_private.import_item(text,text,text,text,jsonb,text,text)'])p;
select pg_temp.sp_ok(pg_temp.sp_def('pipstart_editorial_private.generation_snapshot(bigint)')
  like '%when ''forex'' then ''0'' when ''crypto'' then ''1'' else ''2'' end%','generation orders smc after crypto');

-- The patched functions keep their security, search path and grants.
select pg_temp.sp_ok(prosecdef and proconfig @> array['search_path=""'],'create stays security definer with empty search path')
  from pg_proc where oid='public.pipstart_editorial_create(text,text,text,text,jsonb,text)'::regprocedure;
select pg_temp.sp_ok(not has_function_privilege(r,'pipstart_editorial_private.import_item(text,text,text,text,jsonb,text,text)','execute'),'import denied to '||r)
  from unnest(array['anon','authenticated','service_role'])r;

-- The table itself: an smc row is accepted, an unknown path is refused.
insert into auth.users(id,email) values('f3000000-0000-4000-8000-000000000001','smc-path@example.test');
insert into pipstart_editorial_private.items(id,family,learning_path,parent_id,created_by,latest_revision)
  values('smc-path-test','course','smc',null,'f3000000-0000-4000-8000-000000000001',0);
select pg_temp.sp_ok(exists(select 1 from pipstart_editorial_private.items where id='smc-path-test' and learning_path='smc'),'smc course row stored');
do $$ begin
  begin
    insert into pipstart_editorial_private.items(id,family,learning_path,parent_id,created_by,latest_revision)
      values('other-path-test','course','stocks',null,'f3000000-0000-4000-8000-000000000001',0);
    raise exception 'SMC path assertion: unknown path accepted';
  exception when check_violation then null;
  end;
end $$;
rollback;
