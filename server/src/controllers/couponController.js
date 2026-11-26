import db from '../config/db.js';

export const validateCoupon = (req, res) => {
  try {
    const { code, subtotal = 0 } = req.body;
    if (!code) {
      return res.status(400).json({ success: false, message: 'Coupon code is required.' });
    }

    const coupon = db.get('SELECT * FROM coupons WHERE code = ? AND is_active = 1', [code.toUpperCase().trim()]);
    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Invalid or inactive coupon code.' });
    }

    if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) {
      return res.status(400).json({ success: false, message: 'This coupon has expired.' });
    }

    if (Number(subtotal) < coupon.min_purchase) {
      return res.status(400).json({
        success: false,
        message: `This coupon requires a minimum subtotal of ₹${coupon.min_purchase.toFixed(2)}.`
      });
    }

    let discountAmount = 0;
    if (coupon.discount_type === 'percentage') {
      discountAmount = Math.round((Number(subtotal) * (coupon.discount_value / 100)) * 100) / 100;
    } else {
      discountAmount = Math.min(coupon.discount_value, Number(subtotal));
    }

    res.json({
      success: true,
      message: `Coupon "${coupon.code}" applied successfully!`,
      coupon: {
        code: coupon.code,
        discountType: coupon.discount_type,
        discountValue: coupon.discount_value,
        discountAmount
      }
    });
  } catch (error) {
    console.error('validateCoupon error:', error);
    res.status(500).json({ success: false, message: 'Failed to validate coupon.' });
  }
};

export const getCoupons = (req, res) => {
  try {
    const coupons = db.query('SELECT * FROM coupons ORDER BY id DESC');
    res.json({ success: true, coupons });
  } catch (error) {
    console.error('getCoupons error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch coupons.' });
  }
};

export const createCoupon = (req, res) => {
  try {
    const { code, discount_type, discount_value, min_purchase = 0, expires_at } = req.body;
    if (!code || !discount_type || !discount_value) {
      return res.status(400).json({ success: false, message: 'Code, discount type and value are required.' });
    }

    db.run(
      'INSERT INTO coupons (code, discount_type, discount_value, min_purchase, expires_at) VALUES (?, ?, ?, ?, ?)',
      [code.toUpperCase().trim(), discount_type, Number(discount_value), Number(min_purchase), expires_at || null]
    );

    const coupon = db.get('SELECT * FROM coupons WHERE code = ?', [code.toUpperCase().trim()]);
    res.status(201).json({ success: true, message: 'Coupon created!', coupon });
  } catch (error) {
    console.error('createCoupon error:', error);
    res.status(500).json({ success: false, message: 'Failed to create coupon.' });
  }
};

export const deleteCoupon = (req, res) => {
  try {
    const { id } = req.params;
    db.run('DELETE FROM coupons WHERE id = ?', [Number(id)]);
    res.json({ success: true, message: 'Coupon deleted successfully.' });
  } catch (error) {
    console.error('deleteCoupon error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete coupon.' });
  }
};
