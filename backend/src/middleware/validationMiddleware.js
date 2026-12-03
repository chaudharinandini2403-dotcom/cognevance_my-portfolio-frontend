import { body, validationResult } from 'express-validator';

/**
 * Validation and sanitization rules for contact submission
 * 1. Validate full name
 * 2. Validate email
 * 3. Validate subject
 * 4. Validate message
 * 5. Sanitize input (trim, escape where appropriate, normalize email)
 */
export const contactValidationRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Full name is required.')
    .isLength({ min: 2, max: 150 })
    .withMessage('Name must be between 2 and 150 characters.')
    .escape(),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),

  body('subject')
    .trim()
    .notEmpty()
    .withMessage('Subject is required.')
    .isLength({ min: 4, max: 255 })
    .withMessage('Subject must be between 4 and 255 characters.')
    .escape(),

  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message cannot be empty.')
    .isLength({ min: 20, max: 5000 })
    .withMessage('Message must be between 20 and 5000 characters.')
    .escape()
];

/**
 * Middleware to check validation results and respond with clear format
 */
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed. Please correct the highlighted errors.',
      errors: errors.array().map((err) => ({
        field: err.path || err.param,
        message: err.msg
      }))
    });
  }
  next();
};
