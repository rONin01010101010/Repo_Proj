const express = require('express');
const router = express.Router();
const { Faculty } = require('../models');

// Get all faculties
router.get('/', async (req, res, next) => {
  try {
    const faculties = await Faculty.findAll({
      attributes: ['id', 'name', 'abbreviation', 'description'],
      order: [['name', 'ASC']]
    });

    res.status(200).json({
      success: true,
      data: { faculties }
    });
  } catch (error) {
    next(error);
  }
});

// Get faculty by ID
router.get('/:id', async (req, res, next) => {
  try {
    const faculty = await Faculty.findByPk(req.params.id);

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { faculty }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
