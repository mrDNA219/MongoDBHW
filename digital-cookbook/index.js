import Recipe from "./models/recipe.js";
import { connectDB } from "./db.js";


const tomatoSoup = {
    title: 'Classic Tomato Soup',
    description: 'A simple and delicious homemade tomato soup.',
    ingredients: ['Tomatoes', 'Onion', 'Garlic', 'Vegetable Broth', 'Olive Oil'],
    instructions: '1. Saute onions and garlic. 2. Add tomatoes and broth. 3. Simmer and blend.',
    prepTimeInMinutes: 30
}

async function createRecipe() {
    try {
       const newRecipe = new Recipe(tomatoSoup);
       const result = await newRecipe.save();
       if(result){
            return result;
       } else {
        console.log('Error saving new recipe to database');
       }
    } catch(error){
        console.error(error);
    }
};

async function findAllRecipes() {
    try {
        const result = await Recipe.find({});
        if(result){
            return result;
        } else {
            console.log("Error getting all recipes from database");
        }

    } catch (error){
        console.error(error);
    }
};

async function findRecipeByTitle(title) {
    try {
        const result = await Recipe.findOne({title: title});
        if(result) {
            return result;
        } else {
            console.log("Error getting recipe from database");
        }
    } catch (error) {
        console.error(error);
    }
};

async function updateRecipeDescription(title, newDescription) {
    try {
        const result = await Recipe.findOneAndUpdate({title: title}, {description: newDescription}, {new: true});
        if(result) {
            return result;
        } else {
            console.log("Error updated recipe");
        }
    } catch (error){
        console.error(error);
    }
};

async function deleteRecipe(title) {
    try {
        const result = await Recipe.deleteOne({title: title}, {requireFilter: true});
        if(result){
            return result;
        } else {
            console.log("Error deleting recipe");
        }
    } catch (error){
        console.error(error);
    }
}

async function executeDatabaseFunctions() {
    const newRecipe = await createRecipe(tomatoSoup);
    console.log("created recipe: ", newRecipe);
    const recipe = await findRecipeByTitle("Classic Tomato Soup");
    console.log("found recipe: ", recipe);
    const updatedRecipe = await updateRecipeDescription("Classic Tomato Soup", "Testing this out");
    console.log("updated recipe: ", updatedRecipe);
    const deletedRecipe = await deleteRecipe('Classic Tomato Soup');
    if(deletedRecipe){
        console.log("recipe successfully deleted");

    } else {
        console.log("error deleting recipe");
    }
}

connectDB();
// executeDatabaseFunctions();
// await createRecipe(tomatoSoup)
// await updateRecipeDescription('Classic Tomato Soup', 'Testing database update function');
await deleteRecipe('Classic Tomato Soup');