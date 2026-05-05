const express = require('express');
const { 
    getUserProfile, 
    updateUserProfile, 
    getUserItems, 
    getUsers, 
    deleteUser 
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
    .get(protect, admin, getUsers);

router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

router.route('/items')
    .get(protect, getUserItems);

router.route('/:id')
    .delete(protect, admin, deleteUser);

module.exports = router;
