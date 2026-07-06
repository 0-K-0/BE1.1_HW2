const mongoose = require("mongoose");
const PlayerProfileSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true },
    firstName: { type: String },
    lastName: { type: String },
    age: { type: Number },
    gender: [{ type: String, enum: ["Male", "Female", "Other"] }],
    country: { type: String },
    isActive: { type: Boolean },
    gamesPlayed: { type: Number },
    lavel: [
      {
        type: String,
        enum: ["Beginner", "Intermediate", "Advanced", "Expert"],
      },
    ],
    prefrredGame: { type: String },
    createdAt: { type: Date },
    updatedAt: { type: Date },
  },
  { timestamps: true },
);
module.exports = mongoose.model("PlayerProfile", PlayerProfileSchema);
