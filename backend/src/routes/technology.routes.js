const express = require('express');
const router = express.Router();
const { Technology } = require('../models');

// Get all technologies
router.get('/', async (req, res, next) => {
  try {
    const technologies = await Technology.findAll({
      attributes: ['id', 'name', 'category'],
      order: [['name', 'ASC']]
    });

    res.status(200).json({
      success: true,
      data: { technologies }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
