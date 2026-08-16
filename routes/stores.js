const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const { getStores, createStore } = require('../controllers/storeController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');


const optionalAuth = (req, res, next) => {
  const token = req.header('Authorization');
  if (token) {
    return authMiddleware(req, res, next);
  }
  next();
};

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const storeValidation = [
check('name', 'Store name is required').not().isEmpty(),
check('email', 'Please include a valid email').isEmail(),
check('address', 'Address cannot exceed 400 characters').isLength({ max: 400 }),
check('owner_id', 'Owner ID is required').isNumeric()];


router.get('/', optionalAuth, getStores);
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), storeValidation, validate, createStore);

module.exports = router;