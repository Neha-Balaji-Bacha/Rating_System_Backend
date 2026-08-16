const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const { getUsers, createUser } = require('../controllers/userController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const userValidation = [
check('name', 'Name must be between 20 and 60 characters').isLength({ min: 20, max: 60 }),
check('email', 'Please include a valid email').isEmail(),
check('address', 'Address cannot exceed 400 characters').isLength({ max: 400 }),
check('password', 'Password must be 8-16 characters long').isLength({ min: 8, max: 16 }),
check('password', 'Password must contain at least one uppercase letter').matches(/[A-Z]/),
check('password', 'Password must contain at least one special character').matches(/[!@#$%^&*(),.?":{}|<>]/),
check('role', 'Role is required').isIn(['ADMIN', 'USER', 'STORE_OWNER'])];



router.use(authMiddleware, roleMiddleware(['ADMIN']));

router.get('/', getUsers);
router.post('/', userValidation, validate, createUser);

module.exports = router;