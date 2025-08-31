
const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { createRecipe, getMyRecipes, updateRecipe, deleteRecipe } = require('../controllers/recipeController');

router.use(auth);
router.post('/', createRecipe);
router.get('/', getMyRecipes);
router.put('/:id', updateRecipe);
router.delete('/:id', deleteRecipe);

module.exports = router;
