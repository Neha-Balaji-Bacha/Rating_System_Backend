const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const { submitRating, updateRating } = require('../controllers/ratingController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const ratingValidation = [
check('rating', 'Rating must be a number between 1 and 5').isInt({ min: 1, max: 5 })];



router.use(authMiddleware, roleMiddleware(['USER']));

router.post('/', [
check('store_id', 'Store ID is required').isNumeric(),
...ratingValidation],
validate, submitRating);

router.put('/:id', ratingValidation, validate, updateRating);

module.exports = router;