create table products (
  id bigint generated always as identity primary key,
  name text not null,
  category text not null,
  description text,
  image_url text,
  sizes jsonb not null
);
alter table products enable row level security;
create policy "anyone can read products" on products for select using (true);
insert into products (name, category, description, image_url, sizes) values
('Classic Fudge','Brownies','The original classic: rich, fudgy and chocolatey.','/products/classic-fudge.jpeg','[{"label":"4 pcs","price":800},{"label":"6 pcs","price":1150},{"label":"9 pcs","price":1650}]'),
('Milk Chocolate Chunk','Brownies','Loaded with creamy milk chocolate chunks.','/products/milk-chocolate-chunk.jpeg','[{"label":"4 pcs","price":900},{"label":"6 pcs","price":1300},{"label":"9 pcs","price":1850}]'),
('Dark Chocolate Chunk','Brownies','Intense dark chocolate chunks.','/products/dark-chocolate-chunk.jpeg','[{"label":"4 pcs","price":900},{"label":"6 pcs","price":1300},{"label":"9 pcs","price":1850}]'),
('White Chocolate Chunk','Brownies','Smooth white chocolate chunks.','/products/white-chocolate-chunk.jpeg','[{"label":"4 pcs","price":900},{"label":"6 pcs","price":1300},{"label":"9 pcs","price":1850}]'),
('Double Chocolate Chunk','Brownies','Milk and dark chocolate chunks.','/products/double-chocolate-chunk.jpeg','[{"label":"4 pcs","price":900},{"label":"6 pcs","price":1300},{"label":"9 pcs","price":1850}]'),
('Triple Chocolate Chunk','Brownies','Milk, dark and white chocolate chunks.','/products/triple-chocolate-chunk.jpeg','[{"label":"4 pcs","price":900},{"label":"6 pcs","price":1300},{"label":"9 pcs","price":1850}]'),
('Oreo Chunk','Brownies','Packed with crushed Oreo chunks.','/products/oreo-chunk.jpeg','[{"label":"4 pcs","price":900},{"label":"6 pcs","price":1300},{"label":"9 pcs","price":1850}]'),
('Walnut','Brownies','Classic fudge with crunchy walnuts.','/products/walnut.jpeg','[{"label":"4 pcs","price":900},{"label":"6 pcs","price":1300},{"label":"9 pcs","price":1850}]'),
('Buttons','Brownies','Topped with chocolate buttons.','/products/buttons-brownie.jpeg','[{"label":"4 pcs","price":900},{"label":"6 pcs","price":1300},{"label":"9 pcs","price":1850}]'),
('Assorted Box','Boxes','All nine flavours in one box.','/products/assorted-box.jpeg','[{"label":"9 pcs","price":1850}]'),
('Brownie Bites Tub with Dip','Tubs','A tub of 12 brownie bites.','/products/brownie-bites-tub.jpeg','[{"label":"12 bites","price":600}]'),
('Chocolate Loaded Tub','Tubs','A tub of 12 brownie bites.','/products/chocolate-loaded-brownie-tub.jpeg','[{"label":"12 bites","price":700}]'),
('Cadbury Loaded Tub','Tubs','A tub of 12 brownie bites.','/products/cadbury-loaded-brownie-tub.jpeg','[{"label":"12 bites","price":800}]'),
('Oreo Loaded Tub','Tubs','A tub of 12 brownie bites.','/products/oreo-loaded-brownie-tub.jpeg','[{"label":"12 bites","price":800}]'),
('KitKat Loaded Tub','Tubs','A tub of 12 brownie bites.','/products/kitkat-loaded-brownie-tub.jpeg','[{"label":"12 bites","price":1100}]');
grant select on public.products to anon, authenticated;
