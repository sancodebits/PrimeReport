const express = require('express');
const router = express.Router();
const { register, login, getBookmarks, addBookmark, removeBookmark, getProfile } = require('../controllers/userController');
const { authMiddleware } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/profile', authMiddleware, getProfile);
router.get('/bookmarks', authMiddleware, getBookmarks);
router.post('/bookmarks', authMiddleware, addBookmark);
router.delete('/bookmarks/:id', authMiddleware, removeBookmark);

module.exports = router;
