const Recipe = require("../models/recipeModal")

exports.getAllRecipes = async (req, res) => {
    try {
        console.log("Inside get all recipes");
        const recipes = await Recipe.find();
        res.status(200).json(recipes);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.getRecipes = async (req, res) => {
    try {
        console.log("Inside get recipes");
        const { id } = req.params
        console.log(id)
        const recipe = await Recipe.findOne({ _id: id })
        res.status(200).json(recipe);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.getRelatedRecipes = async (req, res) => {
    try {
        console.log("Inside get related recipes");
        const cuisine = req.query.cuisine
        const recipe = await Recipe.find({cuisine})
        res.status(200).json(recipe);
    } catch (err) {
        res.status(500).json(err);
    }
    
};