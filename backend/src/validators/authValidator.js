const Joi = require('joi');

// Register validation schema
exports.registerSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),

  password: Joi.string()
    .min(8)
    .required()
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .messages({
      'string.min': 'Password must be at least 8 characters long',
      'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, and one number',
      'any.required': 'Password is required'
    }),

  firstName: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.min': 'First name must be at least 2 characters',
      'string.max': 'First name cannot exceed 100 characters',
      'any.required': 'First name is required'
    }),

  lastName: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.min': 'Last name must be at least 2 characters',
      'string.max': 'Last name cannot exceed 100 characters',
      'any.required': 'Last name is required'
    }),

  role: Joi.string()
    .valid('student', 'supervisor', 'admin')
    .default('student')
    .messages({
      'any.only': 'Role must be student, supervisor, or admin'
    }),

  facultyId: Joi.number()
    .integer()
    .positive()
    .allow(null)
    .messages({
      'number.base': 'Faculty ID must be a number',
      'number.positive': 'Faculty ID must be positive'
    }),

  department: Joi.string()
    .max(100)
    .allow(null, '')
    .messages({
      'string.max': 'Department cannot exceed 100 characters'
    }),

  studentId: Joi.string()
    .max(50)
    .allow(null, '')
    .messages({
      'string.max': 'Student ID cannot exceed 50 characters'
    }),

  bio: Joi.string()
    .max(500)
    .allow(null, '')
    .messages({
      'string.max': 'Bio cannot exceed 500 characters'
    })
});

// Login validation schema
exports.loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),

  password: Joi.string()
    .required()
    .messages({
      'any.required': 'Password is required'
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
