const express = require('express');
const jwtMiddleware = require('../middleware/jwtMiddleware')

const router = express.Router();
recipeController = require("../controllers/recipeController")
userController = require("../controllers/userControllder")
const savedrecipeController = require('../controllers/savedController')
const downloadRecipeController = require("../controllers/downloadController")



// test route
router.get("/api/All-Recipes",recipeController.getAllRecipes)
router.post("/api/registerUser",userController.registerUser)
router.post("/api/loginUser",userController.loginUser)
router.get("/api/getRecipes/:id",recipeController.getRecipes)
router.get(`/api/getRelatedRecipes`,recipeController.getRelatedRecipes)
router.post(`/api/addTestimoney`,userController.addTestimoney)
router.get(`/api/getTestimoney`,userController.getTestimoney)
router.post('/api/addSavedRecipe/:id',jwtMiddleware,savedrecipeController.addToSavedRecipe)
router.get('/api/getSavedRecipe/:id',jwtMiddleware,savedrecipeController.getSavedRecipe)
router.delete('/api/deleteSavedRecipe/:id',jwtMiddleware,savedrecipeController.deleteSavedRecipe)
router.post('/api/downloadRecipe/:id',jwtMiddleware,downloadRecipeController.addToDownloadRecipe)
router.get('/api/getdownloadRecipe/:id',jwtMiddleware,downloadRecipeController.getdownloadRecipe)


module.exports = router;
