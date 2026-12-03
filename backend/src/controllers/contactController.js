import { ContactModel } from '../models/contactModel.js';

/**
 * Handle contact form submission
 * 1. Receives validated and sanitized form data
 * 2. Inserts record into MySQL using parameterized SQL queries
 * 3. Handles database errors cleanly
 * 4. Returns 201 Created on success
 */
export const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    const fullName = name ? name.trim() : '';
    const cleanEmail = email ? email.trim() : '';
    const cleanSubject = subject ? subject.trim() : '';
    const cleanMessage = message ? message.trim() : '';

    // Attempt database insertion into MySQL using parameterized query
    try {
      const savedRecord = await ContactModel.create({
        fullName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage
      });

      console.log(`✅ [MySQL DB] New contact message inserted with ID: ${savedRecord.id} from ${fullName} <${cleanEmail}>`);

      return res.status(201).json({
        success: true,
        message: 'Thank you! Your message has been received and saved successfully.',
        data: {
          id: savedRecord.id,
          name: fullName,
          subject: cleanSubject,
          createdAt: savedRecord.createdAt
        }
      });
    } catch (dbError) {
      console.error(`❌ [MySQL Database Error] Failed to persist message:`, dbError.message);

      // Return informative database error to client without leaking sensitive credentials
      return res.status(503).json({
        success: false,
        message: 'Database storage is currently unavailable. Please verify MySQL service or email directly at nayana.chaudhari.dev@example.com.',
        code: dbError.code || 'DB_ERROR'
      });
    }
  } catch (error) {
    next(error);
  }
};
