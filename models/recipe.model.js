const mongooes = require("mongooes");
const RecipeSchema = new mongooes.Schema(
  {
    title: { type: String, required: true },
    image: { type: String, required: true },
    servings: { type: Number },
    preppingTime: { type: String },
    cookTime: { type: String },
    ingredients: [{ type: String }],
    directions: [{ type: String }],
    notes: { type: String },
  },
  { timestamps: true },
);
module.exports = mongooes.model("RecipeCard", RecipeSchema);
