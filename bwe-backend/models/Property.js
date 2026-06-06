const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  loc: { type: String, required: true },
  price: { type: Number, required: true },
  img: { type: String, required: true },
  beds: { type: Number, required: true },
  baths: { type: Number, required: true },
  sqft: { type: String, required: true },
  featured: { type: Boolean, default: false },
  desc: { type: String, required: true },
  interiors: [{ type: String }] // Array of string for multiple interior images
}, { timestamps: true }); // Isse createdAt aur updatedAt khud ban jayega

module.exports = mongoose.model('Property', propertySchema);