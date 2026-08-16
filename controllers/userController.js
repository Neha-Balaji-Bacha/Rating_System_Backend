const bcrypt = require('bcryptjs');
const db = require('../config/db');




const getUsers = async (req, res) => {
  try {
    const [users] = await db.execute('SELECT id, name, email, address, role FROM users');





    for (let user of users) {
      if (user.role === 'STORE_OWNER') {
        const [stores] = await db.execute('SELECT id FROM stores WHERE owner_id = ?', [user.id]);
        if (stores.length > 0) {
          const storeId = stores[0].id;
          const [ratings] = await db.execute('SELECT AVG(rating) as avgRating FROM ratings WHERE store_id = ?', [storeId]);
          user.storeRating = ratings[0].avgRating ? parseFloat(ratings[0].avgRating).toFixed(2) : 'No ratings';
        } else {
          user.storeRating = 'No store assigned';
        }
      }
    }

    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};




const createUser = async (req, res) => {
  const { name, email, password, address, role, branchName } = req.body;

  try {

    const [existingUsers] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, address, role || 'USER']
    );


    if (role === 'STORE_OWNER' && branchName && branchName.trim() !== '') {
      await db.execute(
        'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
        [branchName.trim(), email, address, result.insertId]
      );
    }

    res.status(201).json({ message: 'User created successfully', userId: result.insertId });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = { getUsers, createUser };