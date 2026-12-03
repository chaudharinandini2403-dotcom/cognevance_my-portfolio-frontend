import rateLimit from 'express-rate-limit';

/**
 * General API Rate Limiter
 * Restricts excessive calls to API endpoints (100 requests per 15 minutes per IP)
 */
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.'
  }
});

/**
 * Strict Contact Form Rate Limiter
 * Prevents spam submissions / bot attacks on POST /api/contact (5 requests per 15 minutes per IP)
 */
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Max 10 submissions per 15 minutes per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many contact messages sent from this IP. Please wait 15 minutes before submitting again.'
  }
});
