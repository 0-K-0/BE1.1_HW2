const mongoose = require("mongoose");
const FacebookPostSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: Date },
  post: [{ type: String }],
  likes: { type: Number, default: 0 },
  comments: { type: Number, default: 0 },
  shares: { type: Number, default: 0 },
});
module.exports = mongoose.model("FacebookPost", FacebookPostSchema);
