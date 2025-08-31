
const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { getRecipeSuggestions } = require('../controllers/aiController');

router.use(auth);
router.get('/suggest', getRecipeSuggestions);

module.exports = router;
