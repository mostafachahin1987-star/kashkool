-- Kashkool store database schema (run in Supabase SQL Editor)
create extension if not exists pgcrypto;
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(), name text not null, description text,
 price numeric(10,2) not null check(price>=0), compare_at_price numeric(10,2),
 category text not null check(category in ('health','home','drinks')),
 image_url text, stock integer not null default 0 check(stock>=0),
 active boolean not null default true, created_at timestamptz not null default now()
);
create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete set null,
 customer_name text not null, phone text not null, address text not null,
 payment_method text not null default 'cod' check(payment_method='cod'),
 subtotal numeric(10,2) not null, shipping_fee numeric(10,2) not null,
 total numeric(10,2) not null, status text not null default 'new'
 check(status in ('new','confirmed','shipping','delivered','cancelled')),
 created_at timestamptz not null default now()
);
create table if not exists public.order_items (
 id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade,
 product_id uuid references public.products(id) on delete set null, product_name text not null,
 unit_price numeric(10,2) not null, quantity integer not null check(quantity>0)
);
create table if not exists public.admins(user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists public.store_settings(id integer primary key default 1 check(id=1),shipping_fee numeric(10,2) not null default 45,promo_text text);
insert into public.store_settings(id,shipping_fee,promo_text) values(1,45,'عروض كشكول في انتظارك') on conflict(id) do nothing;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.admins enable row level security;
alter table public.store_settings enable row level security;
create policy "Public can read active products" on public.products for select using(active or exists(select 1 from public.admins where user_id=auth.uid()));
create policy "Admins manage products" on public.products for all using(exists(select 1 from public.admins where user_id=auth.uid())) with check(exists(select 1 from public.admins where user_id=auth.uid()));
create policy "Customers can create orders" on public.orders for insert with check(user_id is null or user_id=auth.uid());
create policy "Customers can view own orders" on public.orders for select using(user_id=auth.uid() or exists(select 1 from public.admins where user_id=auth.uid()));
create policy "Admins update orders" on public.orders for update using(exists(select 1 from public.admins where user_id=auth.uid())) with check(exists(select 1 from public.admins where user_id=auth.uid()));
create policy "Order items insert for guest or owner" on public.order_items for insert with check(exists(select 1 from public.orders o where o.id=order_id and (o.user_id is null or o.user_id=auth.uid() or exists(select 1 from public.admins where user_id=auth.uid()))));
create policy "Order items visible to owner or admin" on public.order_items for select using(exists(select 1 from public.orders o where o.id=order_id and (o.user_id=auth.uid() or exists(select 1 from public.admins where user_id=auth.uid()))));
create policy "Public read settings" on public.store_settings for select using(true);
create policy "Admins update settings" on public.store_settings for all using(exists(select 1 from public.admins where user_id=auth.uid())) with check(exists(select 1 from public.admins where user_id=auth.uid()));
-- Storage: create a public bucket named product-images in Supabase Storage.

-- Storage policies: create the public product-images bucket in the Supabase dashboard first.
create policy "Public can view product images" on storage.objects for select using (bucket_id = 'product-images');
create policy "Admins upload product images" on storage.objects for insert with check (bucket_id = 'product-images' and exists(select 1 from public.admins where user_id = auth.uid()));
create policy "Admins update product images" on storage.objects for update using (bucket_id = 'product-images' and exists(select 1 from public.admins where user_id = auth.uid()));
create policy "Admins delete product images" on storage.objects for delete using (bucket_id = 'product-images' and exists(select 1 from public.admins where user_id = auth.uid()));
