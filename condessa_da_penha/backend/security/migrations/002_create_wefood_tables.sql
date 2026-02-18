-- Migration: Create WeFood tables
-- Sistema de delivery (restaurantes, cardápios, pedidos)

-- Create ENUM types
CREATE TYPE order_status AS ENUM (
    'pending',
    'confirmed',
    'preparing',
    'ready',
    'out_for_delivery',
    'delivered',
    'cancelled'
);

CREATE TYPE payment_method AS ENUM (
    'pix',
    'credit_card',
    'debit_card',
    'cash'
);

-- Create wefood_categories table
CREATE TABLE wefood_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    slug VARCHAR(50) NOT NULL UNIQUE,
    icon VARCHAR(10),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_wefood_categories_slug ON wefood_categories (slug);

-- Create wefood_restaurants table
CREATE TABLE wefood_restaurants (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    image VARCHAR,
    banner VARCHAR,
    address VARCHAR(200),
    rating FLOAT NOT NULL DEFAULT 0,
    total_reviews INTEGER NOT NULL DEFAULT 0,
    delivery_time VARCHAR(20) NOT NULL DEFAULT '30-40 min',
    delivery_fee FLOAT NOT NULL DEFAULT 5.00,
    min_order FLOAT NOT NULL DEFAULT 0,
    is_open BOOLEAN NOT NULL DEFAULT true,
    opening_hours VARCHAR(50),
    owner_id UUID REFERENCES moradores(id),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX ix_wefood_restaurants_name ON wefood_restaurants (name);
CREATE INDEX ix_restaurants_rating ON wefood_restaurants (rating);
CREATE INDEX ix_restaurants_is_open ON wefood_restaurants (is_open);

-- Create restaurant_categories (many-to-many)
CREATE TABLE restaurant_categories (
    restaurant_id INTEGER NOT NULL REFERENCES wefood_restaurants(id) ON DELETE CASCADE,
    category_id INTEGER NOT NULL REFERENCES wefood_categories(id) ON DELETE CASCADE,
    PRIMARY KEY (restaurant_id, category_id)
);

-- Create wefood_menu_items table
CREATE TABLE wefood_menu_items (
    id SERIAL PRIMARY KEY,
    restaurant_id INTEGER NOT NULL REFERENCES wefood_restaurants(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price FLOAT NOT NULL,
    image VARCHAR,
    section VARCHAR(50),
    "order" INTEGER NOT NULL DEFAULT 0,
    is_available BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_wefood_menu_items_restaurant_id ON wefood_menu_items (restaurant_id);
CREATE INDEX ix_menu_items_restaurant_section ON wefood_menu_items (restaurant_id, section);

-- Create wefood_orders table
CREATE TABLE wefood_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id INTEGER NOT NULL REFERENCES wefood_restaurants(id),
    customer_id UUID NOT NULL REFERENCES moradores(id),
    status order_status NOT NULL DEFAULT 'pending',
    subtotal FLOAT NOT NULL,
    delivery_fee FLOAT NOT NULL,
    total FLOAT NOT NULL,
    delivery_address VARCHAR(200) NOT NULL,
    delivery_notes TEXT,
    payment_method payment_method NOT NULL,
    estimated_time VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    confirmed_at TIMESTAMP WITH TIME ZONE,
    delivered_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX ix_wefood_orders_id ON wefood_orders (id);
CREATE INDEX ix_wefood_orders_restaurant_id ON wefood_orders (restaurant_id);
CREATE INDEX ix_wefood_orders_customer_id ON wefood_orders (customer_id);
CREATE INDEX ix_orders_customer_created ON wefood_orders (customer_id, created_at);
CREATE INDEX ix_orders_status ON wefood_orders (status);

-- Create wefood_order_items table
CREATE TABLE wefood_order_items (
    id SERIAL PRIMARY KEY,
    order_id UUID NOT NULL REFERENCES wefood_orders(id) ON DELETE CASCADE,
    menu_item_id INTEGER NOT NULL REFERENCES wefood_menu_items(id),
    quantity INTEGER NOT NULL,
    unit_price FLOAT NOT NULL,
    subtotal FLOAT NOT NULL,
    notes TEXT
);

CREATE INDEX ix_wefood_order_items_order_id ON wefood_order_items (order_id);

-- Insert default categories
INSERT INTO wefood_categories (name, slug, icon) VALUES
    ('Hambúrguer', 'hamburguer', '🍔'),
    ('Pizza', 'pizza', '🍕'),
    ('Japonês', 'japones', '🍣'),
    ('Mexicano', 'mexicano', '🌮'),
    ('Italiano', 'italiano', '🍝'),
    ('Brasileira', 'brasileira', '🍲'),
    ('Chinês', 'chines', '🥡'),
    ('Doces', 'doces', '🍰'),
    ('Lanches', 'lanches', '🥪'),
    ('Saudável', 'saudavel', '🥗'),
    ('Bebidas', 'bebidas', '🧃'),
    ('Açaí', 'acai', '🍦');

-- Comments
COMMENT ON TABLE wefood_restaurants IS 'Restaurantes disponíveis no WeFood';
COMMENT ON TABLE wefood_menu_items IS 'Itens do cardápio dos restaurantes';
COMMENT ON TABLE wefood_orders IS 'Pedidos realizados pelos usuários';
COMMENT ON TABLE wefood_order_items IS 'Itens de cada pedido';

