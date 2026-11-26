import db from '../config/db.js';

export const createOrder = (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items,
      paymentMethod = 'Credit Card',
      couponCode,
      notes
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order must contain at least one item.' });
    }

    if (!customerName || !customerEmail || !shippingAddress) {
      return res.status(400).json({ success: false, message: 'Customer name, email, and shipping address are required.' });
    }

    // Check products stock & verify prices
    let subtotal = 0;
    const verifiedItems = [];

    for (const item of items) {
      const prod = db.get('SELECT id, name, price, stock, images FROM products WHERE id = ?', [item.productId || item.id]);
      if (!prod) {
        return res.status(400).json({ success: false, message: `Product with ID ${item.productId || item.id} no longer exists.` });
      }
      const qty = parseInt(item.quantity) || 1;
      if (prod.stock < qty) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${prod.name}". Available: ${prod.stock}, Requested: ${qty}`
        });
      }

      const itemTotal = prod.price * qty;
      subtotal += itemTotal;
      const imgs = JSON.parse(prod.images || '[]');

      verifiedItems.push({
        productId: prod.id,
        name: prod.name,
        price: prod.price,
        quantity: qty,
        total: itemTotal,
        image: imgs[0] || item.image || ''
      });
    }

    // Coupon discount calculation
    let discount = 0;
    if (couponCode) {
      const coupon = db.get('SELECT * FROM coupons WHERE code = ? AND is_active = 1', [couponCode.toUpperCase().trim()]);
      if (coupon && subtotal >= (coupon.min_purchase || 0)) {
        if (coupon.discount_type === 'percentage') {
          discount = Math.round((subtotal * (coupon.discount_value / 100)) * 100) / 100;
        } else {
          discount = Math.min(coupon.discount_value, subtotal);
        }
      }
    }

    const shippingFee = subtotal >= 8400 ? 0 : 999;
    const taxableSubtotal = Math.max(0, subtotal - discount);
    const tax = Math.round((taxableSubtotal * 0.08) * 100) / 100;
    const total = Math.round((taxableSubtotal + shippingFee + tax) * 100) / 100;

    const orderNumber = `ORD-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const trackingNumber = `TRK-${Math.floor(100000 + Math.random() * 900000)}-EXP`;

    // Calculate estimated delivery: 3 to 5 business days from now
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 4);
    const estDeliveryStr = deliveryDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const userId = req.user ? req.user.id : null;
    const addressStr = typeof shippingAddress === 'string' ? shippingAddress : JSON.stringify(shippingAddress);

    // Initial payment status
    const initialPaymentStatus = paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid';

    // Insert Order
    const orderResult = db.run(`
      INSERT INTO orders (
        order_number, invoice_number, user_id, customer_name, customer_email, customer_phone,
        shipping_address, subtotal, discount, shipping_fee, tax, total,
        payment_method, payment_status, order_status, tracking_number,
        estimated_delivery, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      orderNumber,
      invoiceNumber,
      userId,
      customerName.trim(),
      customerEmail.toLowerCase().trim(),
      customerPhone || '',
      addressStr,
      subtotal,
      discount,
      shippingFee,
      tax,
      total,
      paymentMethod,
      initialPaymentStatus,
      'Confirmed',
      trackingNumber,
      estDeliveryStr,
      notes || ''
    ]);

    const orderId = orderResult.lastInsertRowid;

    // Record Payment if paid online (Card, UPI / Razorpay, NetBanking)
    if (initialPaymentStatus === 'Paid') {
      const transactionId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      db.run(`
        INSERT INTO payments (order_id, invoice_number, user_id, amount, payment_mode, transaction_id, status)
        VALUES (?, ?, ?, ?, ?, ?, 'Success')
      `, [orderId, invoiceNumber, userId, total, paymentMethod, transactionId]);
    }

    // Insert Order Items and reduce product stock
    for (const it of verifiedItems) {
      db.run(`
        INSERT INTO order_items (order_id, product_id, product_name, product_image, price, quantity, total)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [orderId, it.productId, it.name, it.image, it.price, it.quantity, it.total]);

      db.run('UPDATE products SET stock = stock - ? WHERE id = ?', [it.quantity, it.productId]);
    }

    const createdOrder = db.get('SELECT * FROM orders WHERE id = ?', [orderId]);
    createdOrder.shipping_address = JSON.parse(createdOrder.shipping_address || '{}');
    createdOrder.items = verifiedItems;

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order: createdOrder
    });
  } catch (error) {
    console.error('createOrder error:', error);
    res.status(500).json({ success: false, message: 'Failed to process order.' });
  }
};

export const getMyOrders = (req, res) => {
  try {
    const orders = db.query(`
      SELECT o.*, COUNT(oi.id) as total_items
      FROM orders o
      LEFT JOIN order_items oi ON oi.order_id = o.id
      WHERE o.user_id = ?
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `, [req.user.id]);

    const enrichedOrders = orders.map(o => ({
      ...o,
      shipping_address: JSON.parse(o.shipping_address || '{}')
    }));

    res.json({ success: true, orders: enrichedOrders });
  } catch (error) {
    console.error('getMyOrders error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve orders.' });
  }
};

export const getOrderByIdOrNumber = (req, res) => {
  try {
    const { identifier } = req.params;

    let order = db.get('SELECT * FROM orders WHERE order_number = ?', [identifier]);
    if (!order && !isNaN(identifier)) {
      order = db.get('SELECT * FROM orders WHERE id = ?', [Number(identifier)]);
    }

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found. Please verify your order number.' });
    }

    // Get order items
    const items = db.query('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
    order.items = items;
    order.shipping_address = JSON.parse(order.shipping_address || '{}');

    // Build tracking timeline
    const timeline = generateOrderTimeline(order);
    order.timeline = timeline;

    res.json({ success: true, order });
  } catch (error) {
    console.error('getOrderByIdOrNumber error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch order details.' });
  }
};

export const cancelOrder = (req, res) => {
  try {
    const { id } = req.params;
    const order = db.get('SELECT * FROM orders WHERE id = ?', [Number(id)]);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    // Check authorization: must be owner or admin
    if (req.user.role !== 'admin' && req.user.id !== order.user_id) {
      return res.status(403).json({ success: false, message: 'Unauthorized to cancel this order.' });
    }

    if (order.order_status === 'Shipped' || order.order_status === 'Delivered') {
      return res.status(400).json({ success: false, message: `Cannot cancel order that is already ${order.order_status.toLowerCase()}.` });
    }

    // Restore inventory stock
    const items = db.query('SELECT product_id, quantity FROM order_items WHERE order_id = ?', [order.id]);
    for (const item of items) {
      if (item.product_id) {
        db.run('UPDATE products SET stock = stock + ? WHERE id = ?', [item.quantity, item.product_id]);
      }
    }

    db.run("UPDATE orders SET order_status = 'Cancelled', updated_at = CURRENT_TIMESTAMP WHERE id = ?", [order.id]);

    res.json({ success: true, message: 'Order cancelled successfully and inventory restored.' });
  } catch (error) {
    console.error('cancelOrder error:', error);
    res.status(500).json({ success: false, message: 'Failed to cancel order.' });
  }
};

// Helper to generate dynamic progress milestones based on current order status
function generateOrderTimeline(order) {
  const steps = [
    { key: 'placed', label: 'Order Placed', desc: 'We received your order request.', date: order.created_at },
    { key: 'confirmed', label: 'Order Confirmed', desc: 'Payment verified and items reserved.', date: order.created_at },
    { key: 'processing', label: 'Processing & Packing', desc: 'Your items are inspected and packed at fulfillment hub.', date: null },
    { key: 'shipped', label: 'Shipped & In Transit', desc: `Courier carrier assigned: ${order.tracking_number || 'Carrier assigned'}.`, date: null },
    { key: 'delivered', label: 'Delivered', desc: 'Package delivered to the destination address.', date: order.estimated_delivery }
  ];

  const statusOrder = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered'];
  const currentIndex = statusOrder.indexOf(order.order_status);

  return steps.map((step, idx) => {
    let state = 'pending';
    if (order.order_status === 'Cancelled') {
      state = idx === 0 ? 'completed' : 'cancelled';
    } else if (idx <= currentIndex) {
      state = 'completed';
    } else if (idx === currentIndex + 1) {
      state = 'current';
    }

    return {
      ...step,
      state,
      isCompleted: state === 'completed',
      isCurrent: state === 'current'
    };
  });
}
