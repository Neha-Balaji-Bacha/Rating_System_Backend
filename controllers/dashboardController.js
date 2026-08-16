const db = require('../config/db');




const getAdminDashboard = async (req, res) => {
  try {
    const [[usersResult]] = await db.execute('SELECT COUNT(*) as totalUsers FROM users');
    const [[storesResult]] = await db.execute('SELECT COUNT(*) as totalStores FROM stores');
    const [[ratingsResult]] = await db.execute('SELECT COUNT(*) as totalRatings FROM ratings');

    res.json({
      totalUsers: usersResult.totalUsers,
      totalStores: storesResult.totalStores,
      totalRatings: ratingsResult.totalRatings
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};




const getStoreOwnerDashboard = async (req, res) => {
  try {
    const userId = req.user.id;


    const [stores] = await db.execute('SELECT id FROM stores WHERE owner_id = ?', [userId]);
    if (stores.length === 0) {
      return res.json({ averageRating: null, users: [] });
    }
    const storeId = stores[0].id;


    const [[ratingResult]] = await db.execute('SELECT AVG(rating) as averageRating FROM ratings WHERE store_id = ?', [storeId]);
    const averageRating = ratingResult.averageRating ? parseFloat(ratingResult.averageRating).toFixed(2) : null;


    const [users] = await db.execute(`
      SELECT u.id, u.name, u.email, r.rating, r.created_at
      FROM users u
      JOIN ratings r ON u.id = r.user_id
      WHERE r.store_id = ?
    `, [storeId]);

    res.json({
      averageRating,
      users
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = { getAdminDashboard, getStoreOwnerDashboard };