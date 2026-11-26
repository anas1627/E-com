import db from '../config/db.js';

export const getProducts = (req, res) => {
  try {
    const {
      search,
      category,
      brand,
      minPrice,
      maxPrice,
      inStock,
      featured,
      sort = 'newest',
      page = 1,
      limit = 12
    } = req.query;

    let whereClauses = [];
    let params = [];

    // Search query
    if (search && search.trim()) {
      whereClauses.push('(p.name LIKE ? OR p.description LIKE ? OR c.name LIKE ? OR b.name LIKE ?)');
      const term = `%${search.trim()}%`;
      params.push(term, term, term, term);
    }

    // Category filter (slug or id)
    if (category && category !== 'all') {
      if (isNaN(category)) {
        whereClauses.push('c.slug = ?');
        params.push(category);
      } else {
        whereClauses.push('p.category_id = ?');
        params.push(Number(category));
      }
    }

    // Brand filter (slug or id)
    if (brand && brand !== 'all') {
      if (isNaN(brand)) {
        whereClauses.push('b.slug = ?');
        params.push(brand);
      } else {
        whereClauses.push('p.brand_id = ?');
        params.push(Number(brand));
      }
    }

    // Price range
    if (minPrice) {
      whereClauses.push('p.price >= ?');
      params.push(Number(minPrice));
    }
    if (maxPrice) {
      whereClauses.push('p.price <= ?');
      params.push(Number(maxPrice));
    }

    // Stock
    if (inStock === 'true' || inStock === '1') {
      whereClauses.push('p.stock > 0');
    }

    // Featured
    if (featured === 'true' || featured === '1') {
      whereClauses.push('p.featured = 1');
    }

    const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';

    // Count total matching
    const countSql = `
      SELECT COUNT(*) as total 
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      ${whereSql}
    `;
    const totalCount = db.get(countSql, params).total;

    // Sorting
    let orderBy = 'p.created_at DESC';
    if (sort === 'price_asc') orderBy = 'p.price ASC';
    else if (sort === 'price_desc') orderBy = 'p.price DESC';
    else if (sort === 'rating') orderBy = 'p.rating DESC';
    else if (sort === 'name_asc') orderBy = 'p.name ASC';
    else if (sort === 'popular') orderBy = 'p.reviews_count DESC';

    // Pagination
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 12));
    const offset = (pageNum - 1) * limitNum;

    const selectSql = `
      SELECT p.*, c.name as category_name, c.slug as category_slug,
             b.name as brand_name, b.slug as brand_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      ${whereSql}
      ORDER BY ${orderBy}
      LIMIT ? OFFSET ?
    `;

    const products = db.query(selectSql, [...params, limitNum, offset]).map(p => ({
      ...p,
      images: JSON.parse(p.images || '[]'),
      specifications: JSON.parse(p.specifications || '{}')
    }));

    res.json({
      success: true,
      products,
      pagination: {
        total: totalCount,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(totalCount / limitNum)
      }
    });
  } catch (error) {
    console.error('getProducts error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve products.' });
  }
};

export const getProductById = (req, res) => {
  try {
    const { id } = req.params;
    let product;

    if (!isNaN(id)) {
      product = db.get(`
        SELECT p.*, c.name as category_name, c.slug as category_slug,
               b.name as brand_name, b.slug as brand_slug
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        WHERE p.id = ?
      `, [Number(id)]);
    }

    if (!product) {
      product = db.get(`
        SELECT p.*, c.name as category_name, c.slug as category_slug,
               b.name as brand_name, b.slug as brand_slug
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN brands b ON p.brand_id = b.id
        WHERE p.slug = ?
      `, [id]);
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    product.images = JSON.parse(product.images || '[]');
    product.specifications = JSON.parse(product.specifications || '{}');

    // Get reviews
    const reviews = db.query(
      'SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC LIMIT 10',
      [product.id]
    );
    product.reviews = reviews;

    // Get related products in same category
    const related = db.query(`
      SELECT id, name, slug, price, compare_price, images, rating, reviews_count
      FROM products
      WHERE category_id = ? AND id != ?
      LIMIT 4
    `, [product.category_id, product.id]).map(p => ({
      ...p,
      images: JSON.parse(p.images || '[]')
    }));

    res.json({
      success: true,
      product,
      related
    });
  } catch (error) {
    console.error('getProductById error:', error);
    res.status(500).json({ success: false, message: 'Error retrieving product.' });
  }
};

export const createProduct = (req, res) => {
  try {
    const {
      name,
      slug,
      category_id,
      brand_id,
      price,
      compare_price,
      stock = 0,
      description = '',
      images = [],
      featured = 0,
      specifications = {}
    } = req.body;

    if (!name || !price) {
      return res.status(400).json({ success: false, message: 'Name and price are required.' });
    }

    const genSlug = (slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')) + '-' + Date.now().toString().slice(-4);
    const imagesArr = Array.isArray(images) ? images : (images ? [images] : []);

    const result = db.run(`
      INSERT INTO products (
        name, slug, category_id, brand_id, price, compare_price, stock,
        description, images, featured, specifications
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      name.trim(),
      genSlug,
      category_id ? Number(category_id) : null,
      brand_id ? Number(brand_id) : null,
      Number(price),
      compare_price ? Number(compare_price) : null,
      Number(stock),
      description,
      JSON.stringify(imagesArr),
      featured ? 1 : 0,
      JSON.stringify(specifications)
    ]);

    const created = db.get('SELECT * FROM products WHERE id = ?', [result.lastInsertRowid]);
    created.images = JSON.parse(created.images || '[]');
    created.specifications = JSON.parse(created.specifications || '{}');

    res.status(201).json({
      success: true,
      message: 'Product created successfully!',
      product: created
    });
  } catch (error) {
    console.error('createProduct error:', error);
    res.status(500).json({ success: false, message: 'Failed to create product.' });
  }
};

export const updateProduct = (req, res) => {
  try {
    const { id } = req.params;
    const existing = db.get('SELECT id FROM products WHERE id = ?', [Number(id)]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const {
      name,
      category_id,
      brand_id,
      price,
      compare_price,
      stock,
      description,
      images,
      featured,
      specifications
    } = req.body;

    db.run(`
      UPDATE products SET
        name = COALESCE(?, name),
        category_id = COALESCE(?, category_id),
        brand_id = COALESCE(?, brand_id),
        price = COALESCE(?, price),
        compare_price = COALESCE(?, compare_price),
        stock = COALESCE(?, stock),
        description = COALESCE(?, description),
        images = COALESCE(?, images),
        featured = COALESCE(?, featured),
        specifications = COALESCE(?, specifications),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      name ? name.trim() : null,
      category_id !== undefined ? Number(category_id) : null,
      brand_id !== undefined ? Number(brand_id) : null,
      price !== undefined ? Number(price) : null,
      compare_price !== undefined ? Number(compare_price) : null,
      stock !== undefined ? Number(stock) : null,
      description !== undefined ? description : null,
      images !== undefined ? JSON.stringify(images) : null,
      featured !== undefined ? (featured ? 1 : 0) : null,
      specifications !== undefined ? JSON.stringify(specifications) : null,
      Number(id)
    ]);

    const updated = db.get('SELECT * FROM products WHERE id = ?', [Number(id)]);
    updated.images = JSON.parse(updated.images || '[]');
    updated.specifications = JSON.parse(updated.specifications || '{}');

    res.json({
      success: true,
      message: 'Product updated successfully!',
      product: updated
    });
  } catch (error) {
    console.error('updateProduct error:', error);
    res.status(500).json({ success: false, message: 'Failed to update product.' });
  }
};

export const deleteProduct = (req, res) => {
  try {
    const { id } = req.params;
    db.run('DELETE FROM products WHERE id = ?', [Number(id)]);
    res.json({ success: true, message: 'Product deleted successfully.' });
  } catch (error) {
    console.error('deleteProduct error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete product.' });
  }
};
