create table orders (
  id bigint generated always as identity primary key,
  code text unique not null,
  name text not null,
  phone text not null,
  email text,
  address text not null,
  notes text,
  items jsonb not null,
  total int not null,
  status text not null default 'Received',
  created_at timestamptz default now()
);
alter table orders enable row level security;
create policy "anyone can place an order" on orders for insert to anon with check (status = 'Received');
grant insert on orders to anon;
create function track_order(order_code text)
returns table (status text, total int, items jsonb)
language sql security definer set search_path = public
as $$ select status, total, items from orders where code = upper(order_code) $$;
grant execute on function track_order(text) to anon;
