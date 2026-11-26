import db from '../config/db.js';

export const getProductReviews = (req, res) => {
  try {
    const { productId } = req.params;
    const reviews = db.query(
      'SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC',
      [Number(productId)]
    );
    res.json({ success: true, reviews });
  } catch (error) {
    console.error('getProductReviews error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch reviews.' });
  }
};

export const addReview = (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5.' });
    }

    const prod = db.get('SELECT id FROM products WHERE id = ?', [Number(productId)]);
    if (!prod) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const userName = req.user ? req.user.name : (req.body.userName || 'Anonymous Shopper');
    const userId = req.user ? req.user.id : null;

    db.run(
      'INSERT INTO reviews (product_id, user_id, user_name, rating, comment) VALUES (?, ?, ?, ?, ?)',
      [Number(productId), userId, userName, Number(rating), comment || '']
    );

    // Recalculate average rating & reviews_count for product
    const stats = db.get(
      'SELECT COUNT(*) as count, AVG(rating) as avg_rating FROM reviews WHERE product_id = ?',
      [Number(productId)]
    );

    const newAvg = Math.round((stats.avg_rating || 5) * 10) / 10;
    const newCount = stats.count || 0;

    db.run(
      'UPDATE products SET rating = ?, reviews_count = ? WHERE id = ?',
      [newAvg, newCount, Number(productId)]
    );

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully!',
      review: {
        product_id: Number(productId),
        user_name: userName,
        rating: Number(rating),
        comment,
        created_at: new Date().toISOString()
      },
      newStats: { rating: newAvg, reviews_count: newCount }
    });
  } catch (error) {
    console.error('addReview error:', error);
    res.status(500).json({ success: false, message: 'Failed to submit review.' });
  }
};
