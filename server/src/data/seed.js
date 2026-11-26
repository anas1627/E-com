// Database Seeder Script
import bcrypt from 'bcryptjs';
import db from '../config/db.js';
import { categoriesData, brandsData, productsData, couponsData } from './seedData.js';

export async function seedDatabase() {
  console.log('🌱 Starting database seeding...');

  try {
    // 1. Seed Users (Admin and Customer)
    const existingUsers = db.query('SELECT COUNT(*) as count FROM users');
    if (existingUsers[0].count === 0) {
      console.log('Inserting default users...');
      const adminPass = await bcrypt.hash('admin123', 10);
      const userPass = await bcrypt.hash('user123', 10);

      db.run(
        `INSERT INTO users (name, email, password, role, avatar) VALUES (?, ?, ?, ?, ?)`,
        ['Store Admin', 'admin@shop.com', adminPass, 'admin', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80']
      );

      db.run(
        `INSERT INTO users (name, email, password, role, avatar) VALUES (?, ?, ?, ?, ?)`,
        ['Sarah Jenkins', 'user@shop.com', userPass, 'user', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80']
      );
    }

    // 2. Seed Categories
    const existingCats = db.query('SELECT COUNT(*) as count FROM categories');
    if (existingCats[0].count === 0) {
      console.log('Inserting categories...');
      for (const cat of categoriesData) {
        db.run(
          `INSERT INTO categories (name, slug, description, image) VALUES (?, ?, ?, ?)`,
          [cat.name, cat.slug, cat.description, cat.image]
        );
      }
    }

    // 3. Seed Brands (insert if not present)
    console.log('Ensuring brands are seeded...');
    for (const b of brandsData) {
      const exists = db.get('SELECT id FROM brands WHERE slug = ?', [b.slug]);
      if (!exists) {
        db.run(
          `INSERT INTO brands (name, slug, logo) VALUES (?, ?, ?)`,
          [b.name, b.slug, b.logo]
        );
      }
    }

    // 4. Seed Products (insert if not present)
    console.log('Ensuring all products are seeded...');
    const categories = db.query('SELECT id, slug FROM categories');
    const catMap = Object.fromEntries(categories.map(c => [c.slug, c.id]));

    const brands = db.query('SELECT id, slug FROM brands');
    const brandMap = Object.fromEntries(brands.map(b => [b.slug, b.id]));

    for (const prod of productsData) {
      const exists = db.get('SELECT id FROM products WHERE slug = ?', [prod.slug]);
      if (!exists) {
        const catId = catMap[prod.categorySlug] || null;
        const brandId = brandMap[prod.brandSlug] || null;

        db.run(
          `INSERT INTO products (
            name, slug, category_id, brand_id, price, compare_price, stock, 
            description, images, featured, rating, reviews_count, specifications
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            prod.name,
            prod.slug,
            catId,
            brandId,
            prod.price,
            prod.compare_price,
            prod.stock,
            prod.description,
            JSON.stringify(prod.images),
            prod.featured || 0,
            prod.rating || 4.7,
            prod.reviews_count || 24,
            JSON.stringify(prod.specifications || {})
          ]
        );
      }
    }

    // 5. Seed Coupons
    const existingCoupons = db.query('SELECT COUNT(*) as count FROM coupons');
    if (existingCoupons[0].count === 0) {
      console.log('Inserting coupons...');
      for (const cp of couponsData) {
        db.run(
          `INSERT INTO coupons (code, discount_type, discount_value, min_purchase) VALUES (?, ?, ?, ?)`,
          [cp.code, cp.discount_type, cp.discount_value, cp.min_purchase]
        );
      }
    }

    // 6. Seed Sample Orders for Tracking demo
    const existingOrders = db.query('SELECT COUNT(*) as count FROM orders');
    if (existingOrders[0].count === 0) {
      console.log('Inserting initial sample demo orders...');
      const user = db.get('SELECT id FROM users WHERE email = ?', ['user@shop.com']);
      const sampleProds = db.query('SELECT id, name, price, images FROM products LIMIT 2');

      if (sampleProds.length >= 2) {
        const orderNumber = 'ORD-2026-98124';
        const address = JSON.stringify({
          fullName: 'Sarah Jenkins',
          street: '742 Evergreen Terrace',
          city: 'Springfield',
          state: 'OR',
          zip: '97477',
          country: 'United States',
          phone: '+1 (555) 019-2834'
        });

        const subtotal = sampleProds[0].price + sampleProds[1].price;
        const shipping = 0;
        const tax = Math.round(subtotal * 0.08 * 100) / 100;
        const total = subtotal + shipping + tax;

        const orderResult = db.run(
          `INSERT INTO orders (
            order_number, user_id, customer_name, customer_email, customer_phone,
            shipping_address, subtotal, discount, shipping_fee, tax, total,
            payment_method, payment_status, order_status, tracking_number, estimated_delivery
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            orderNumber,
            user ? user.id : 2,
            'Sarah Jenkins',
            'user@shop.com',
            '+1 (555) 019-2834',
            address,
            subtotal,
            0,
            shipping,
            tax,
            total,
            'Credit Card',
            'Paid',
            'Processing',
            'TRK-98124-FEDEX',
            'Nov 28, 2026'
          ]
        );

        const orderId = orderResult.lastInsertRowid;

        // Insert Order Items
        for (const p of sampleProds) {
          const imgs = JSON.parse(p.images || '[]');
          db.run(
            `INSERT INTO order_items (order_id, product_id, product_name, product_image, price, quantity, total)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [orderId, p.id, p.name, imgs[0] || '', p.price, 1, p.price]
          );
        }

        // Add a delivered sample order too for history testing
        const orderNumber2 = 'ORD-2026-87102';
        const orderResult2 = db.run(
          `INSERT INTO orders (
            order_number, user_id, customer_name, customer_email, customer_phone,
            shipping_address, subtotal, discount, shipping_fee, tax, total,
            payment_method, payment_status, order_status, tracking_number, estimated_delivery
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            orderNumber2,
            user ? user.id : 2,
            'Sarah Jenkins',
            'user@shop.com',
            '+1 (555) 019-2834',
            address,
            sampleProds[0].price,
            0,
            0,
            Math.round(sampleProds[0].price * 0.08 * 100) / 100,
            sampleProds[0].price + Math.round(sampleProds[0].price * 0.08 * 100) / 100,
            'Cash on Delivery',
            'Paid',
            'Delivered',
            'TRK-87102-UPS',
            'Nov 20, 2026'
          ]
        );
        const orderId2 = orderResult2.lastInsertRowid;
        const imgs2 = JSON.parse(sampleProds[0].images || '[]');
        db.run(
          `INSERT INTO order_items (order_id, product_id, product_name, product_image, price, quantity, total)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [orderId2, sampleProds[0].id, sampleProds[0].name, imgs2[0] || '', sampleProds[0].price, 1, sampleProds[0].price]
        );
      }
    }

    // 7. Seed Initial Payments
    const existingPayments = db.query('SELECT COUNT(*) as count FROM payments');
    if (existingPayments[0].count === 0) {
      console.log('Inserting initial payments records...');
      const paidOrders = db.query("SELECT id, user_id, total, payment_method, order_number FROM orders WHERE payment_status = 'Paid'");
      for (const po of paidOrders) {
        const invNum = `INV-2026-${Math.floor(10000 + Math.random() * 90000)}`;
        const txnId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
        db.run(`
          INSERT INTO payments (order_id, invoice_number, user_id, amount, payment_mode, transaction_id, status)
          VALUES (?, ?, ?, ?, ?, ?, 'Success')
        `, [po.id, invNum, po.user_id, po.total, po.payment_method || 'Credit Card', txnId]);

        // ensure order has invoice number too
        db.run('UPDATE orders SET invoice_number = ? WHERE id = ?', [invNum, po.id]);
      }
    }

    console.log('✅ Database seeding finished successfully!');
  } catch (err) {
    console.error('❌ Error during database seeding:', err);
  }
}

// Allow direct CLI execution: node src/data/seed.js
if (process.argv[1]?.endsWith('seed.js')) {
  seedDatabase();
}
