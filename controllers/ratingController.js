const db = require('../config/db');




const submitRating = async (req, res) => {
  const { store_id, rating } = req.body;
  const user_id = req.user.id;

  try {

    const [stores] = await db.execute('SELECT * FROM stores WHERE id = ?', [store_id]);
    if (stores.length === 0) {
      return res.status(404).json({ message: 'Store not found' });
    }


    const [existingRatings] = await db.execute('SELECT * FROM ratings WHERE user_id = ? AND store_id = ?', [user_id, store_id]);

    if (existingRatings.length > 0) {
      return res.status(400).json({ message: 'You have already rated this store. Please update your rating instead.' });
    }

    const [result] = await db.execute(
      'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)',
      [user_id, store_id, rating]
    );

    res.status(201).json({ message: 'Rating submitted successfully', ratingId: result.insertId });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};




const updateRating = async (req, res) => {
  const { rating } = req.body;
  const ratingId = req.params.id;
  const user_id = req.user.id;

  try {

    const [existingRatings] = await db.execute('SELECT * FROM ratings WHERE id = ?', [ratingId]);

    if (existingRatings.length === 0) {
      return res.status(404).json({ message: 'Rating not found' });
    }

    if (existingRatings[0].user_id !== user_id) {
      return res.status(403).json({ message: 'Not authorized to update this rating' });
    }

    await db.execute('UPDATE ratings SET rating = ? WHERE id = ?', [rating, ratingId]);

    res.json({ message: 'Rating updated successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = { submitRating, updateRating };