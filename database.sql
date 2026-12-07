CREATE DATABASE IF NOT EXISTS ange_gasaro_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ange_gasaro_db;

CREATE TABLE IF NOT EXISTS menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    category ENUM('traditional', 'grills', 'sides', 'drinks') NOT NULL,
    price_rwf INT NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    is_featured TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_ref VARCHAR(20) NOT NULL UNIQUE,
    guest_name VARCHAR(100) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(120) DEFAULT NULL,
    reservation_date DATE NOT NULL,
    reservation_time TIME NOT NULL,
    guests INT NOT NULL,
    seating_area VARCHAR(60) DEFAULT 'Main Dining Room',
    special_notes TEXT,
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_ref VARCHAR(20) NOT NULL UNIQUE,
    customer_name VARCHAR(100) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    order_type ENUM('dine-in', 'takeaway', 'delivery') DEFAULT 'takeaway',
    delivery_address VARCHAR(255) DEFAULT NULL,
    total_rwf INT NOT NULL,
    status ENUM('received', 'preparing', 'ready', 'completed') DEFAULT 'received',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    item_name VARCHAR(120) NOT NULL,
    quantity INT NOT NULL,
    unit_price_rwf INT NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

INSERT INTO menu_items (name, category, price_rwf, description, image_url) VALUES
('Whole Grilled Lake Kivu Tilapia', 'grills', 12000, 'Charcoal-grilled fresh tilapia marinated in garlic, ginger, and lemon, served with plantains and kachumbari.', 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80'),
('Goat Brochettes & Agatogo', 'traditional', 6500, 'Tender spiced goat skewers grilled over acacia embers alongside slow-simmered green bananas and peanut sauce.', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80'),
('Traditional Isombe & Ubugari', 'traditional', 5000, 'Slow-cooked pounded cassava leaves enriched with palm oil, ground peanuts, and smoked fish, served with warm ubugari.', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'),
('Prime Beef Medallion', 'grills', 14500, 'Pan-seared Rwandan highland beef tenderloin with peppercorn jus, herb roasted potatoes, and steamed garden greens.', 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'),
('Crispy Fried Plantains & Sambaza', 'sides', 4500, 'Golden caramelized sweet plantains paired with crispy Lake Kivu silverfish and tangy chili-lime dip.', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80'),
('Garden Avocado & Mango Salad', 'sides', 4000, 'Ripe Kigali avocados, sweet mango slices, cherry tomatoes, red onion, and honey-passion vinaigrette.', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'),
('Fresh Passion & Tree Tomato Juice', 'drinks', 2500, 'Cold-pressed local maracuja and tamarillo juice blended with a hint of fresh ginger and mint.', 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80'),
('Single-Origin Rwandan Arabica Coffee', 'drinks', 2000, 'Freshly roasted Huye Mountain espresso or French press served with homemade spiced biscuits.', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80');
