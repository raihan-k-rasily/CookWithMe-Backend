const mongoose = require('mongoose')

const savedRecipeSchema = new mongoose.Schema({
    recipeId:{
        type:String,
        required:true
    },
    userName:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    userId:{
        type:String,
        required:true
    }
})

module.exports = mongoose.model('savedRecipes',savedRecipeSchema)
