const savedRecipes = require("../models/savedRecipessModal")

exports.addToSavedRecipe=async(req,res)=>{
    console.log(req.body);
    
    const {id}=req.params;
    const userId = req.payload;
    const {userName,image} = req.body;
    console.log("ID =>",id);
    

    try {
        const existingRecipe = await savedRecipes.findOne({recipeId:id,userId})
        if(existingRecipe){
        res.status(402).json("Recipe already added to SavedList")
        }
        else{
            const newRecipe = new savedRecipes({
                recipeId:id,
                userName,
                image,
                userId
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)

        }
        
    } catch (error) {
        
        res.status(500).json("Error", error)
        
    }
}

exports.getSavedRecipe = async(req,res)=>{
    console.log("Inside Get Saved Recipe");
    const userId = req.payload
    try{
         const existingRecipe = await savedRecipes.find({userId})
         if(existingRecipe){
          res.status(200).json(existingRecipe)
         }      
    }
    catch(err){
        res.status(500).json(err)
    }
}


exports.deleteSavedRecipe=async(req,res)=>{
  console.log("Inside Delete Recipe");
  const {id}=req.params
  try {
    const existingRecipe = await savedRecipes.findByIdAndDelete({_id:id})
   res.status(200).json({message: "Deleted Recipe Successfully",recipe: existingRecipe});

  } catch (error) {
    console.log("Error=>",error);
    res.status(500).json("Error", error)
    
  }
}