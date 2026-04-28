const express = require('express');
const router = express.Router();
const { trackShare, getShareCount } = require('../controllers/shareController');

router.post('/', trackShare);
router.get('/:articleId', getShareCount);

module.exports = router;
