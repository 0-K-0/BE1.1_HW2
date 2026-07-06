const mongoose = require("mongoose");
const ProductSchema = new mongooes.Schema(
  {
    title: { type: String, required: true },
    rating: { type: Number, required: true, default: 0 },
    reviews: [{ type: String, required: true }],
    assured: { type: Boolean },
    price: { type: Number, required: true },
    discount: { type: Number },
    offers: [{ type: String }],
    image: { type: String, required: true },
    brand: { type: String },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true },
);
module.exports = mongooes.model("ProductCard", ProductSchema);
