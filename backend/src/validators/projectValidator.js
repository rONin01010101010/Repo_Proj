const Joi = require('joi');

// Create project validation schema
exports.createProjectSchema = Joi.object({
  title: Joi.string()
    .min(5)
    .max(255)
    .required()
    .messages({
      'string.min': 'Title must be at least 5 characters',
      'string.max': 'Title cannot exceed 255 characters',
      'any.required': 'Title is required'
    }),

  description: Joi.string()
    .min(50)
    .required()
    .messages({
      'string.min': 'Description must be at least 50 characters',
      'any.required': 'Description is required'
    }),

  categoryId: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      'number.base': 'Category ID must be a number',
      'any.required': 'Category is required'
    }),

  githubLink: Joi.string()
    .uri()
    .allow(null, '')
    .messages({
      'string.uri': 'GitHub link must be a valid URL'
    }),

  liveDemoLink: Joi.string()
    .uri()
    .allow(null, '')
    .messages({
      'string.uri': 'Live demo link must be a valid URL'
    }),

  year: Joi.number()
    .integer()
    .min(2020)
    .max(2030)
    .required()
    .messages({
      'number.min': 'Year must be 2020 or later',
      'number.max': 'Year must be 2030 or earlier',
      'any.required': 'Year is required'
    }),

  technologies: Joi.array()
    .items(Joi.number().integer().positive())
    .min(1)
    .messages({
      'array.min': 'At least one technology is required'
    })
});

// Update project validation schema
exports.updateProjectSchema = Joi.object({
  title: Joi.string()
    .min(5)
    .max(255)
    .messages({
      'string.min': 'Title must be at least 5 characters',
      'string.max': 'Title cannot exceed 255 characters'
    }),

  description: Joi.string()
    .min(50)
    .messages({
      'string.min': 'Description must be at least 50 characters'
    }),

  categoryId: Joi.number()
    .integer()
    .positive()
    .messages({
      'number.base': 'Category ID must be a number'
    }),

  githubLink: Joi.string()
    .uri()
    .allow(null, '')
    .messages({
      'string.uri': 'GitHub link must be a valid URL'
    }),

  liveDemoLink: Joi.string()
    .uri()
    .allow(null, '')
    .messages({
      'string.uri': 'Live demo link must be a valid URL'
    }),

  technologies: Joi.array()
    .items(Joi.number().integer().positive())
});

// Update project status validation schema
exports.updateStatusSchema = Joi.object({
  status: Joi.string()
    .valid('approved', 'rejected')
    .required()
    .messages({
      'any.only': 'Status must be either approved or rejected',
      'any.required': 'Status is required'
    }),

  rejectionReason: Joi.when('status', {
    is: 'rejected',
    then: Joi.string().required().messages({
      'any.required': 'Rejection reason is required when rejecting a project'
    }),
    otherwise: Joi.string().allow(null, '')
  })
});

// Validation middleware
exports.validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }

    next();
  };
};
