import mongoose, { Schema } from "mongoose";


const recipeSchema = new mongoose.Schema({
    title: {
        type: String
    },
    description: {
        type: String
    },
    ingredients: {
        type: [String]
    },
    instructions: {
        type: String
    },
    prepTimeInMinutes: {
        type: Number
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Recipe = mongoose.model('Recipes', recipeSchema);

export default Recipe;