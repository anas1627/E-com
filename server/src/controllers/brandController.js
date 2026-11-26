import db from '../config/db.js';

export const getBrands = (req, res) => {
  try {
    const brands = db.query(`
      SELECT b.*, COUNT(p.id) as product_count
      FROM brands b
      LEFT JOIN products p ON p.brand_id = b.id
      GROUP BY b.id
      ORDER BY b.name ASC
    `);
    res.json({ success: true, brands });
  } catch (error) {
    console.error('getBrands error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch brands.' });
  }
};

export const createBrand = (req, res) => {
  try {
    const { name, slug, logo } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Brand name is required.' });
    }

    const genSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const result = db.run(
      'INSERT INTO brands (name, slug, logo) VALUES (?, ?, ?)',
      [name.trim(), genSlug, logo || '']
    );

    const brand = db.get('SELECT * FROM brands WHERE id = ?', [result.lastInsertRowid]);
    res.status(201).json({ success: true, message: 'Brand created!', brand });
  } catch (error) {
    console.error('createBrand error:', error);
    res.status(500).json({ success: false, message: 'Failed to create brand.' });
  }
};

export const deleteBrand = (req, res) => {
  try {
    const { id } = req.params;
    db.run('DELETE FROM brands WHERE id = ?', [Number(id)]);
    res.json({ success: true, message: 'Brand deleted successfully.' });
  } catch (error) {
    console.error('deleteBrand error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete brand.' });
  }
};
