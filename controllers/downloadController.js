const DownloadRecipe = require("../models/downloadRecipessModal");

// Add to download
exports.addToDownloadRecipe = async (req, res) => {
  const { id } = req.params;
  const userEmail = req.payload;

  const { name, ingredients, instructions, cuisine, image } = req.body || {};

  try {
    const existingRecipe = await DownloadRecipe.findOne({ recipeId: id, userEmail });

    if (existingRecipe) {
      existingRecipe.count += 1;
      await existingRecipe.save();

      return res.status(200).json({
        message: "Recipe already downloaded (count increased)",
        data: existingRecipe,
      });
    }

    // ✅ declare first
    const newRecipe = new DownloadRecipe({
      recipeId: id,
      name,
      ingredients,
      instructions,
      cuisine,
      image,
      userEmail,
      count: 1,
    });

    // ✅ then use
    await newRecipe.save();

    return res.status(200).json({
      message: "Recipe downloaded successfully",
      data: newRecipe,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error", error: error.message });
  }
};


// Get downloads
exports.getdownloadRecipe = async (req, res) => {
  const userEmail = req.payload;
  try {
    const recipes = await DownloadRecipe.find({ userEmail });
    return res.status(200).json(recipes);
  } catch (err) {
    return res.status(500).json({ message: "Error", error: err.message });
  }
};
