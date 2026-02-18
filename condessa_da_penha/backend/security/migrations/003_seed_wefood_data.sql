-- Migration: Seed WeFood data
-- Popular banco com restaurantes e cardápios de exemplo

-- Inserir Restaurantes
INSERT INTO wefood_restaurants (name, description, image, banner, rating, total_reviews, delivery_time, delivery_fee, min_order, is_open, opening_hours) VALUES
    ('Burger King Express', 'Os melhores hambúrgueres do condomínio!', '/uploads/restaurants/burger.jpg', '/uploads/restaurants/burger_banner.jpg', 4.8, 250, '20-30 min', 5.00, 15.00, true, '11:00-23:00'),
    ('Pizza Prime', 'Pizzas artesanais com massa italiana', '/uploads/restaurants/pizza.jpg', '/uploads/restaurants/pizza_banner.jpg', 4.9, 180, '30-40 min', 6.00, 25.00, true, '18:00-23:30'),
    ('Sushi House', 'Comida japonesa fresca e autêntica', '/uploads/restaurants/sushi.jpg', '/uploads/restaurants/sushi_banner.jpg', 4.7, 120, '40-50 min', 8.00, 30.00, true, '12:00-22:00'),
    ('Taco Loco', 'Sabores autênticos do México', '/uploads/restaurants/taco.jpg', '/uploads/restaurants/taco_banner.jpg', 4.6, 95, '25-35 min', 5.00, 20.00, true, '11:30-23:00'),
    ('Açaí do Bem', 'Açaí cremoso e saboroso', '/uploads/restaurants/acai.jpg', '/uploads/restaurants/acai_banner.jpg', 4.9, 310, '15-25 min', 3.00, 10.00, true, '09:00-22:00'),
    ('Café Gourmet', 'Cafés especiais e lanches', '/uploads/restaurants/cafe.jpg', '/uploads/restaurants/cafe_banner.jpg', 4.5, 150, '15-20 min', 0.00, 8.00, true, '07:00-20:00');

-- Associar restaurantes com categorias
INSERT INTO restaurant_categories (restaurant_id, category_id) VALUES
    (1, (SELECT id FROM wefood_categories WHERE slug = 'hamburguer')),
    (1, (SELECT id FROM wefood_categories WHERE slug = 'lanches')),
    (2, (SELECT id FROM wefood_categories WHERE slug = 'pizza')),
    (2, (SELECT id FROM wefood_categories WHERE slug = 'italiano')),
    (3, (SELECT id FROM wefood_categories WHERE slug = 'japones')),
    (3, (SELECT id FROM wefood_categories WHERE slug = 'saudavel')),
    (4, (SELECT id FROM wefood_categories WHERE slug = 'mexicano')),
    (5, (SELECT id FROM wefood_categories WHERE slug = 'acai')),
    (5, (SELECT id FROM wefood_categories WHERE slug = 'doces')),
    (6, (SELECT id FROM wefood_categories WHERE slug = 'lanches')),
    (6, (SELECT id FROM wefood_categories WHERE slug = 'bebidas'));

-- Cardápio Burger King Express
INSERT INTO wefood_menu_items (restaurant_id, name, description, price, section, "order", is_available) VALUES
    -- Hambúrgueres
    (1, 'Whopper', 'Hambúrguer de carne bovina grelhada, alface, tomate, cebola, picles, ketchup e maionese', 25.90, 'Hambúrgueres', 1, true),
    (1, 'Whopper Duplo', 'Dois hambúrgueres de carne bovina, queijo, alface, tomate, cebola, picles, ketchup e maionese', 32.90, 'Hambúrgueres', 2, true),
    (1, 'Big King', 'Dois hambúrgueres de carne bovina, queijo, alface, cebola e molho especial', 28.90, 'Hambúrgueres', 3, true),
    (1, 'Chicken Crispy', 'Frango empanado crocante, alface e maionese', 22.90, 'Hambúrgueres', 4, true),
    -- Acompanhamentos
    (1, 'Batata Frita Média', 'Batatas fritas crocantes', 8.90, 'Acompanhamentos', 1, true),
    (1, 'Batata Frita Grande', 'Batatas fritas crocantes - porção grande', 12.90, 'Acompanhamentos', 2, true),
    (1, 'Onion Rings', 'Anéis de cebola empanados', 10.90, 'Acompanhamentos', 3, true),
    -- Bebidas
    (1, 'Coca-Cola 500ml', 'Refrigerante Coca-Cola', 6.00, 'Bebidas', 1, true),
    (1, 'Suco Natural 300ml', 'Suco natural de laranja', 7.50, 'Bebidas', 2, true);

-- Cardápio Pizza Prime
INSERT INTO wefood_menu_items (restaurant_id, name, description, price, section, "order", is_available) VALUES
    -- Pizzas Tradicionais
    (2, 'Margherita', 'Molho de tomate, mussarela, manjericão e tomate', 45.00, 'Pizzas Tradicionais', 1, true),
    (2, 'Calabresa', 'Molho de tomate, mussarela, calabresa e cebola', 48.00, 'Pizzas Tradicionais', 2, true),
    (2, 'Portuguesa', 'Molho de tomate, mussarela, presunto, ovo, cebola, azeitona', 52.00, 'Pizzas Tradicionais', 3, true),
    (2, 'Quatro Queijos', 'Molho de tomate, mussarela, gorgonzola, parmesão e provolone', 55.00, 'Pizzas Tradicionais', 4, true),
    -- Pizzas Especiais
    (2, 'Frango Catupiry', 'Molho de tomate, mussarela, frango desfiado e catupiry', 58.00, 'Pizzas Especiais', 1, true),
    (2, 'Bacon com Cheddar', 'Molho de tomate, mussarela, bacon e cheddar', 60.00, 'Pizzas Especiais', 2, true),
    -- Bebidas
    (2, 'Refrigerante 2L', 'Coca-Cola, Guaraná ou Fanta', 12.00, 'Bebidas', 1, true),
    (2, 'Suco 1L', 'Suco natural de frutas', 15.00, 'Bebidas', 2, true);

-- Cardápio Sushi House
INSERT INTO wefood_menu_items (restaurant_id, name, description, price, section, "order", is_available) VALUES
    -- Sushis
    (3, 'Combo Sushi 10 peças', 'Seleção de 10 peças variadas', 45.00, 'Sushis', 1, true),
    (3, 'Combo Sushi 20 peças', 'Seleção de 20 peças variadas', 85.00, 'Sushis', 2, true),
    (3, 'Salmão 8 peças', '8 peças de sushi de salmão', 38.00, 'Sushis', 3, true),
    -- Hot Rolls
    (3, 'Hot Roll Salmão 8 peças', 'Hot roll empanado de salmão com cream cheese', 42.00, 'Hot Rolls', 1, true),
    (3, 'Hot Roll Camarão 8 peças', 'Hot roll empanado de camarão', 48.00, 'Hot Rolls', 2, true),
    -- Temakis
    (3, 'Temaki Salmão', 'Temaki de salmão com cream cheese', 18.00, 'Temakis', 1, true),
    (3, 'Temaki Atum', 'Temaki de atum picante', 16.00, 'Temakis', 2, true);

-- Cardápio Taco Loco
INSERT INTO wefood_menu_items (restaurant_id, name, description, price, section, "order", is_available) VALUES
    -- Tacos
    (4, 'Taco de Carne', 'Tortilla com carne moída temperada, queijo, alface e molho', 12.00, 'Tacos', 1, true),
    (4, 'Taco de Frango', 'Tortilla com frango desfiado, queijo, alface e molho', 11.00, 'Tacos', 2, true),
    (4, 'Trio de Tacos Mix', '3 tacos variados', 32.00, 'Tacos', 3, true),
    -- Burritos
    (4, 'Burrito de Carne', 'Burrito recheado com carne, arroz, feijão e queijo', 28.00, 'Burritos', 1, true),
    (4, 'Burrito Vegetariano', 'Burrito com legumes grelhados e guacamole', 25.00, 'Burritos', 2, true),
    -- Acompanhamentos
    (4, 'Nachos com Queijo', 'Nachos crocantes com molho de queijo', 18.00, 'Acompanhamentos', 1, true),
    (4, 'Guacamole', 'Guacamole fresco com tortillas', 15.00, 'Acompanhamentos', 2, true);

-- Cardápio Açaí do Bem
INSERT INTO wefood_menu_items (restaurant_id, name, description, price, section, "order", is_available) VALUES
    -- Açaí
    (5, 'Açaí 300ml', 'Açaí puro batido', 12.00, 'Açaí', 1, true),
    (5, 'Açaí 500ml', 'Açaí puro batido', 18.00, 'Açaí', 2, true),
    (5, 'Açaí 700ml', 'Açaí puro batido', 24.00, 'Açaí', 3, true),
    -- Adicionais
    (5, 'Granola', 'Adicional', 2.00, 'Adicionais', 1, true),
    (5, 'Banana', 'Adicional', 2.00, 'Adicionais', 2, true),
    (5, 'Morango', 'Adicional', 3.00, 'Adicionais', 3, true),
    (5, 'Leite em Pó', 'Adicional', 2.50, 'Adicionais', 4, true),
    (5, 'Paçoca', 'Adicional', 2.50, 'Adicionais', 5, true);

-- Cardápio Café Gourmet
INSERT INTO wefood_menu_items (restaurant_id, name, description, price, section, "order", is_available) VALUES
    -- Cafés
    (6, 'Espresso', 'Café espresso tradicional', 6.00, 'Cafés', 1, true),
    (6, 'Cappuccino', 'Espresso com leite vaporizado e espuma', 9.00, 'Cafés', 2, true),
    (6, 'Café com Leite', 'Café tradicional com leite', 7.50, 'Cafés', 3, true),
    (6, 'Mocha', 'Espresso com chocolate e leite', 11.00, 'Cafés', 4, true),
    -- Lanches
    (6, 'Croissant Simples', 'Croissant francês', 8.00, 'Lanches', 1, true),
    (6, 'Croissant Recheado', 'Croissant com queijo e presunto', 12.00, 'Lanches', 2, true),
    (6, 'Sanduíche Natural', 'Pão integral com peito de peru e salada', 14.00, 'Lanches', 3, true),
    (6, 'Bolo do Dia (fatia)', 'Bolo caseiro do dia', 8.50, 'Lanches', 4, true);

COMMENT ON TABLE wefood_restaurants IS 'Restaurantes populados com dados de exemplo';

