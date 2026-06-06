const express = require('express');
const router = express.Router();
const Property = require('../models/Property');

// Route 1: Saari properties get karne ke liye + Advanced Filters
router.get('/', async (req, res) => {
  try {
    const { search, priceRange, bedrooms, bathrooms } = req.query;
    let query = {};

    // Agar user ne search box mein kuch type kiya ho
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { loc: { $regex: search, $options: 'i' } }
      ];
    }

    // Price Range Filter Logic
    if (priceRange) {
      if (priceRange === '0-10m') query.price = { $lte: 10000000 };
      else if (priceRange === '10m-20m') query.price = { $gt: 10000000, $lte: 20000000 };
      else if (priceRange === '20m+') query.price = { $gt: 20000000 };
    }

    // Beds aur Baths matching
    if (bedrooms) query.beds = { $gte: parseInt(bedrooms) };
    if (bathrooms) query.baths = { $gte: parseInt(bathrooms) };

    const properties = await Property.find(query);
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Route 2: Kisi Ek Property ki Detail nikalne ke liye (ID se)
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property nahi mili!' });
    res.status(200).json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Route 3: Nayi Property add karne ke liye (Postman se testing ke liye)
router.post('/', async (req, res) => {
  try {
    const newProperty = new Property(req.body);
    const savedProperty = await newProperty.save();
    res.status(201).json(savedProperty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;