const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const { registerUser, loginUser, updatePassword } = require('../controllers/authController');
const { authMiddleware } = require('../middlewares/authMiddleware');


const registerValidation = [
check('name', 'Name must be between 20 and 60 characters').isLength({ min: 20, max: 60 }),
check('email', 'Please include a valid email').isEmail(),
check('address', 'Address cannot exceed 400 characters').isLength({ max: 400 }),
check('password', 'Password must be 8-16 characters long').isLength({ min: 8, max: 16 }),
check('password', 'Password must contain at least one uppercase letter').matches(/[A-Z]/),
check('password', 'Password must contain at least one special character').matches(/[!@#$%^&*(),.?":{}|<>]/)];



const passwordValidation = [
check('newPassword', 'Password must be 8-16 characters long').isLength({ min: 8, max: 16 }),
check('newPassword', 'Password must contain at least one uppercase letter').matches(/[A-Z]/),
check('newPassword', 'Password must contain at least one special character').matches(/[!@#$%^&*(),.?":{}|<>]/)];


const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.post('/register', registerValidation, validate, registerUser);
router.post('/login', [
check('email', 'Please include a valid email').isEmail(),
check('password', 'Password is required').exists()],
validate, loginUser);
router.put('/password', authMiddleware, passwordValidation, validate, updatePassword);

module.exports = router;