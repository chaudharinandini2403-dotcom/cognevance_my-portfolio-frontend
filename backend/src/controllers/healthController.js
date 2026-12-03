import { checkDbConnection } from '../config/db.js';

export const getHealth = async (req, res, next) => {
  try {
    const dbStatus = await checkDbConnection();

    const healthData = {
      success: true,
      service: 'portfolio-backend-api',
      status: 'operational',
      uptime: `${Math.floor(process.uptime())} seconds`,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
      database: dbStatus
    };

    res.status(200).json(healthData);
  } catch (error) {
    next(error);
  }
};

export const getRoot = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Responsive Portfolio API',
    endpoints: {
      health: '/api/health'
    }
  });
};
