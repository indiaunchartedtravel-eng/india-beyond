-- Owner-only, transaction-safe enquiry -> customer conversion.
create or replace function public.ib_convert_enquiry_to_customer(p_enquiry_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  e public.ib_enquiries%rowtype;
  matched_id uuid;
  email_match uuid;
  phone_match uuid;
  v_customer_id uuid;
  was_created boolean := false;
begin
  select * into e from public.ib_enquiries where id = p_enquiry_id for update;
  if not found then raise exception 'Enquiry not found'; end if;

  if e.customer_id is not null then
    return jsonb_build_object('customer_id', e.customer_id, 'created', false, 'already_converted', true);
  end if;

  -- Serialize conversions sharing the same email or phone to reduce duplicate creation.
  if nullif(trim(e.email), '') is not null then
    perform pg_advisory_xact_lock(hashtextextended('email:' || lower(trim(e.email)), 0));
  end if;
  if nullif(regexp_replace(coalesce(e.phone,''), '[^0-9]', '', 'g'), '') is not null then
    perform pg_advisory_xact_lock(hashtextextended('phone:' || regexp_replace(e.phone, '[^0-9]', '', 'g'), 0));
  end if;

  if nullif(trim(e.email), '') is not null then
    select id into email_match from public.ib_customers
      where lower(trim(email)) = lower(trim(e.email))
      order by created_at asc limit 1 for update;
  end if;

  if nullif(regexp_replace(coalesce(e.phone,''), '\D', '', 'g'), '') is not null then
    select id into phone_match from public.ib_customers
      where regexp_replace(coalesce(phone,''), '\D', '', 'g') =
            regexp_replace(e.phone, '\D', '', 'g')
      order by created_at asc limit 1 for update;
  end if;

  if email_match is not null and phone_match is not null and email_match <> phone_match then
    raise exception 'Email and phone match two different customer records. Please review for a possible duplicate before converting.';
  end if;

  matched_id := coalesce(email_match, phone_match);
  if matched_id is null then
    insert into public.ib_customers
      (full_name,email,phone,country,lead_source,status,preferences,notes)
    values
      (e.contact_name,nullif(lower(trim(e.email)),''),nullif(trim(e.phone),''),
       e.country,coalesce(nullif(e.source,''),'website'),'lead',
       jsonb_build_object('destination',e.destination,'programme',e.programme,
         'arrival_date',e.arrival_date,'departure_date',e.departure_date,
         'travellers',e.travellers,'budget',e.budget,'interest',e.interest),
       nullif(e.message,''))
    returning id into v_customer_id;
    was_created := true;
  else
    v_customer_id := matched_id;
  end if;

  update public.ib_enquiries
    set customer_id = v_customer_id, status = 'converted', updated_at = now()
    where id = p_enquiry_id;

  insert into public.ib_activity_log(actor,action,entity_type,entity_id,details)
    values ('owner','enquiry_converted','customer',v_customer_id,
      jsonb_build_object('enquiry_id',p_enquiry_id,'customer_created',was_created));

  return jsonb_build_object('customer_id',v_customer_id,'created',was_created,'already_converted',false);
end;
$$;

revoke all on function public.ib_convert_enquiry_to_customer(uuid) from public, anon, authenticated;
grant execute on function public.ib_convert_enquiry_to_customer(uuid) to service_role;
