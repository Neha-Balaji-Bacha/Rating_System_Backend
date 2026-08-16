const db = require('../config/db');




const getStores = async (req, res) => {
  const userId = req.user ? req.user.id : null;
  const { search } = req.query;

  try {
    let query = `
      SELECT s.id, s.name, s.email, s.address, 
      (SELECT name FROM users WHERE id = s.owner_id) as ownerName,
      (SELECT AVG(rating) FROM ratings WHERE store_id = s.id) as overallRating
    `;
    let params = [];

    if (userId) {
      query += `, (SELECT rating FROM ratings WHERE store_id = s.id AND user_id = ?) as userRating`;
      query += `, (SELECT id FROM ratings WHERE store_id = s.id AND user_id = ?) as ratingId`;
      params.push(userId, userId);
    } else {
      query += `, NULL as userRating, NULL as ratingId`;
    }

    query += ` FROM stores s`;

    if (search) {
      query += ` WHERE s.name LIKE ? OR s.address LIKE ?`;
      params.push(`%${search}%`, `%${search}%`);
    }

    const [stores] = await db.execute(query, params);


    stores.forEach((store) => {
      store.overallRating = store.overallRating ? parseFloat(store.overallRating).toFixed(2) : null;
    });

    res.json(stores);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};




const createStore = async (req, res) => {
  const { name, email, address, owner_id } = req.body;

  try {

    const [existingStores] = await db.execute('SELECT * FROM stores WHERE email = ?', [email]);
    if (existingStores.length > 0) {
      return res.status(400).json({ message: 'Store with this email already exists' });
    }


    const [owners] = await db.execute('SELECT * FROM users WHERE id = ?', [owner_id]);
    if (owners.length === 0) {
      return res.status(400).json({ message: 'Owner user not found' });
    }


    const [result] = await db.execute(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email, address, owner_id]
    );

    res.status(201).json({ message: 'Store created successfully', storeId: result.insertId });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = { getStores, createStore };