const express = require('express');
const router = express.Router();
const { getAdminDashboard, getStoreOwnerDashboard } = require('../controllers/dashboardController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

router.get('/admin', authMiddleware, roleMiddleware(['ADMIN']), getAdminDashboard);
router.get('/store-owner', authMiddleware, roleMiddleware(['STORE_OWNER']), getStoreOwnerDashboard);

module.exports = router;