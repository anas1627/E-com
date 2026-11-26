import db from '../config/db.js';

export const getDashboardStats = (req, res) => {
  try {
    // 1. Revenue
    const revenueRow = db.get("SELECT SUM(total) as revenue FROM orders WHERE order_status != 'Cancelled'");
    const totalRevenue = revenueRow && revenueRow.revenue ? revenueRow.revenue : 0;

    // 2. Orders count
    const totalOrders = db.get('SELECT COUNT(*) as count FROM orders').count;
    const pendingOrders = db.get("SELECT COUNT(*) as count FROM orders WHERE order_status IN ('Pending', 'Processing', 'Confirmed')").count;

    // 3. Products & low stock count
    const totalProducts = db.get('SELECT COUNT(*) as count FROM products').count;
    const lowStockCount = db.get('SELECT COUNT(*) as count FROM products WHERE stock <= 5').count;

    // 4. Customers count
    const totalCustomers = db.get("SELECT COUNT(*) as count FROM users WHERE role = 'user'").count;

    // 5. Recent orders
    const recentOrders = db.query(`
      SELECT o.id, o.order_number, o.customer_name, o.customer_email, o.total,
             o.payment_status, o.order_status, o.created_at,
             COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN order_items oi ON oi.order_id = o.id
      GROUP BY o.id
      ORDER BY o.created_at DESC
      LIMIT 8
    `);

    // 6. Category breakdown for chart
    const categoryStats = db.query(`
      SELECT c.name, COUNT(p.id) as product_count
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.id
      GROUP BY c.id
      ORDER BY product_count DESC
    `);

    // 7. Recent low stock items
    const lowStockItems = db.query(`
      SELECT id, name, stock, price, images
      FROM products
      WHERE stock <= 10
      ORDER BY stock ASC
      LIMIT 5
    `).map(p => ({
      ...p,
      images: JSON.parse(p.images || '[]')
    }));

    res.json({
      success: true,
      stats: {
        totalRevenue: Math.round(totalRevenue * 100) / 100,
        totalOrders,
        pendingOrders,
        totalProducts,
        lowStockCount,
        totalCustomers
      },
      recentOrders,
      categoryStats,
      lowStockItems
    });
  } catch (error) {
    console.error('getDashboardStats error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard metrics.' });
  }
};

export const getAllOrders = (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;

    let where = [];
    let params = [];

    if (status && status !== 'all') {
      where.push('o.order_status = ?');
      params.push(status);
    }

    if (search && search.trim()) {
      where.push('(o.order_number LIKE ? OR o.customer_name LIKE ? OR o.customer_email LIKE ?)');
      const term = `%${search.trim()}%`;
      params.push(term, term, term);
    }

    const whereSql = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';

    const countRow = db.get(`SELECT COUNT(*) as count FROM orders o ${whereSql}`, params);
    const totalCount = countRow ? countRow.count : 0;

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 20));
    const offset = (pageNum - 1) * limitNum;

    const orders = db.query(`
      SELECT o.*, COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN order_items oi ON oi.order_id = o.id
      ${whereSql}
      GROUP BY o.id
      ORDER BY o.created_at DESC
      LIMIT ? OFFSET ?
    `, [...params, limitNum, offset]).map(o => ({
      ...o,
      shipping_address: JSON.parse(o.shipping_address || '{}')
    }));

    res.json({
      success: true,
      orders,
      pagination: {
        total: totalCount,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(totalCount / limitNum)
      }
    });
  } catch (error) {
    console.error('getAllOrders error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve orders.' });
  }
};

export const updateOrderStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { order_status, payment_status, tracking_number, estimated_delivery } = req.body;

    const existing = db.get('SELECT * FROM orders WHERE id = ?', [Number(id)]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    db.run(`
      UPDATE orders SET
        order_status = COALESCE(?, order_status),
        payment_status = COALESCE(?, payment_status),
        tracking_number = COALESCE(?, tracking_number),
        estimated_delivery = COALESCE(?, estimated_delivery),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      order_status || null,
      payment_status || null,
      tracking_number || null,
      estimated_delivery || null,
      Number(id)
    ]);

    const updated = db.get('SELECT * FROM orders WHERE id = ?', [Number(id)]);
    updated.shipping_address = JSON.parse(updated.shipping_address || '{}');

    // If marked as Paid, ensure payment is recorded in payments table
    if (payment_status === 'Paid') {
      const existingPayment = db.get('SELECT id FROM payments WHERE order_id = ?', [Number(id)]);
      if (!existingPayment) {
        const invoiceNum = updated.invoice_number || `INV-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
        const txnId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
        db.run(`
          INSERT INTO payments (order_id, invoice_number, user_id, amount, payment_mode, transaction_id, status)
          VALUES (?, ?, ?, ?, ?, ?, 'Success')
        `, [updated.id, invoiceNum, updated.user_id, updated.total, updated.payment_method || 'Cash on Delivery', txnId]);
      }
    }

    res.json({
      success: true,
      message: 'Order updated successfully!',
      order: updated
    });
  } catch (error) {
    console.error('updateOrderStatus error:', error);
    res.status(500).json({ success: false, message: 'Failed to update order status.' });
  }
};

export const getAllCustomers = (req, res) => {
  try {
    const customers = db.query(`
      SELECT u.id, u.name, u.email, u.role, u.avatar, u.created_at,
             COUNT(o.id) as order_count,
             COALESCE(SUM(CASE WHEN o.order_status != 'Cancelled' THEN o.total ELSE 0 END), 0) as total_spent
      FROM users u
      LEFT JOIN orders o ON o.user_id = u.id
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `);

    res.json({ success: true, customers });
  } catch (error) {
    console.error('getAllCustomers error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch customer list.' });
  }
};

export const getAllPayments = (req, res) => {
  try {
    const payments = db.query(`
      SELECT p.*, o.order_number, o.customer_name, o.customer_email
      FROM payments p
      LEFT JOIN orders o ON p.order_id = o.id
      ORDER BY p.created_at DESC
    `);
    res.json({ success: true, payments });
  } catch (error) {
    console.error('getAllPayments error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch payment records.' });
  }
};

export const deletePayment = (req, res) => {
  try {
    const { id } = req.params;
    db.run('DELETE FROM payments WHERE id = ?', [Number(id)]);
    res.json({ success: true, message: 'Payment record deleted.' });
  } catch (error) {
    console.error('deletePayment error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete payment.' });
  }
};
