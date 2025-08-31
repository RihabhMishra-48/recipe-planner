
const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { setPantry, getPantry } = require('../controllers/pantryController');

router.use(auth);
router.get('/', getPantry);
router.put('/', setPantry);

module.exports = router;
