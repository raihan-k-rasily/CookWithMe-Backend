const mongoose = require('mongoose')

const downloadRecipeSchema = new mongoose.Schema({
    recipeId:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    ingredients:{
        type:Array,
        required:true
    },
    instructions:{
        type:Array,
        required:true
    },
    cuisine:{
        type:String,
        required:true 
    },
    image:{
        type:String,
        required:true
    },
    userEmail:{
        type:String,
        required:true
    },
    count:{
        type:Number,
        required:true
    }
})

module.exports = mongoose.model('downloadRecipes',downloadRecipeSchema)
