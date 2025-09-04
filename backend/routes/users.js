const express = require('express');
const {
  getUserProfile,
  updateUserProfile,
  getUsers,
  deleteUser,
  getUserById,
  updateUser,
} = require('../controllers/userController');
const { registerUser } = require('../controllers/authController'); // Add this import
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');

const router = express.Router();

router.route('/').post(registerUser).get(  getUsers);
router.route('/profile').get( getUserProfile).put( updateUserProfile);
router
  .route('/:id')
  .delete(  deleteUser)
  .get(  getUserById)
  .put( updateUser);

module.exports = router;