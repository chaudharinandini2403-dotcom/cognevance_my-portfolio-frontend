import { Router } from 'express';
import { submitContact } from '../controllers/contactController.js';
import { contactValidationRules, validate } from '../middleware/validationMiddleware.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// POST /api/contact - Submit contact form with rate limiting and validation
router.post('/contact', contactLimiter, contactValidationRules, validate, submitContact);

export default router;
