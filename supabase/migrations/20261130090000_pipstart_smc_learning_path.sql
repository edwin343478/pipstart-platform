-- SMC-a: a third learning path, 'smc' (Smart Money Concepts), beside 'forex' and 'crypto'.
-- The store accepts SMC courses, modules, lessons and quizzes from staff and from the operator
-- import, and a generation orders them after Crypto. Nothing else changes: every function is
-- patched in place from its current definition (one exact text match each, or the migration
-- stops), so grants, owners, security and search paths stay as they are. Existing generations
-- hold no SMC items, so their snapshots and seals are unchanged. Hiding SMC from learners is the
-- site's job (PIPSTART_SMC_ENABLED), not the store's.
begin;
do $$ begin
 if to_regclass('pipstart_editorial_private.items') is null
  or to_regprocedure('public.pipstart_editorial_create(text,text,text,text,jsonb,text)') is null
  or to_regprocedure('pipstart_editorial_private.import_item(text,text,text,text,jsonb,text,text)') is null
  or to_regprocedure('pipstart_editorial_private.generation_snapshot(bigint)') is null then
  raise exception 'Accepted editorial store, import and publication snapshot required'; end if;
 if not exists(select 1 from pg_constraint where conrelid='pipstart_editorial_private.items'::regclass
   and conname='items_learning_path_check' and pg_get_constraintdef(oid) not like '%smc%') then
  raise exception 'Expected the two-path learning_path check; SMC path must not already exist'; end if;
end $$;

alter table pipstart_editorial_private.items drop constraint items_learning_path_check;
alter table pipstart_editorial_private.items add constraint items_learning_path_check
  check(learning_path in ('forex','crypto','smc'));

do $$
declare
  t record;
  d text;
  n integer;
begin
  for t in select * from (values
    ('public.pipstart_editorial_create(text,text,text,text,jsonb,text)'::regprocedure,
     'p_learning_path not in (''forex'',''crypto'')',
     'p_learning_path not in (''forex'',''crypto'',''smc'')'),
    ('pipstart_editorial_private.import_item(text,text,text,text,jsonb,text,text)'::regprocedure,
     'p_learning_path not in (''forex'',''crypto'')',
     'p_learning_path not in (''forex'',''crypto'',''smc'')'),
    ('pipstart_editorial_private.generation_snapshot(bigint)'::regprocedure,
     'case a.learning_path when ''forex'' then ''0'' else ''1'' end',
     'case a.learning_path when ''forex'' then ''0'' when ''crypto'' then ''1'' else ''2'' end')
  ) v(proc, old_text, new_text) loop
    d := pg_get_functiondef(t.proc);
    n := (length(d) - length(replace(d, t.old_text, ''))) / length(t.old_text);
    if n <> 1 then
      raise exception 'Expected exactly one match in %, found %', t.proc, n; end if;
    execute replace(d, t.old_text, t.new_text);
  end loop;
end $$;
commit;
