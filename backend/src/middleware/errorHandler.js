// 404 Route Not Found Middleware
export const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Resource not found at ${req.originalUrl}`
  });
};

// Global Centralized Error Handler Middleware
// Securely prevents exposure of stack traces, database credentials, and internal error internals
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || (err.status ? Number(err.status) : 500);

  // Safe logging in server output (never logged to client)
  console.error(`[Error] ${err.name || 'Server Error'}: ${err.message}`);

  // Normalize client message based on error type
  let clientMessage = err.message || 'Internal Server Error';

  // Specific handling for payload size exceeded (e.g. 413)
  if (err.type === 'entity.too.large' || statusCode === 413) {
    return res.status(413).json({
      success: false,
      message: 'Payload size exceeds the permitted limit (10KB max).'
    });
  }

  // Hide database / raw internal errors in non-development modes
  if (process.env.NODE_ENV === 'production' && statusCode === 500) {
    clientMessage = 'An unexpected server error occurred. Please try again later.';
  }

  res.status(statusCode).json({
    success: false,
    message: clientMessage
  });
};
