import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import healthRoutes from './routes/healthRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import { initDatabase } from './config/db.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = '0.0.0.0';
const NODE_ENV = process.env.NODE_ENV || 'development';

// Support single or comma-separated CLIENT_URL values without trailing slashes
const configuredOrigins = (process.env.CLIENT_URL || 'http://localhost:3000')
  .split(',')
  .map((url) => url.trim().replace(/\/+$/, ''))
  .filter(Boolean);

// 0. Reverse Proxy Trust (Essential for accurate rate-limiting behind Railway/Render/Cloudflare)
app.set('trust proxy', 1);

// 1. Security Headers via Helmet
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: NODE_ENV === 'production' ? undefined : false
}));

// 2. Production & Development CORS Configuration
const allowedOrigins = [
  ...configuredOrigins,
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173'
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (such as mobile apps, curl, or server-to-server health checks)
    if (!origin) return callback(null, true);

    const cleanOrigin = origin.replace(/\/+$/, '');
    const isVercelDomain = /^https:\/\/[a-z0-9-]+(\.vercel\.app)$/.test(cleanOrigin);
    if (allowedOrigins.includes(cleanOrigin) || NODE_ENV === 'development' || isVercelDomain) {
      return callback(null, true);
    }

    const corsError = new Error('CORS blocked: Origin not authorized by policy');
    corsError.statusCode = 403;
    return callback(corsError);
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// 3. Rate Limiting on all API routes
app.use('/api', generalLimiter);

// 4. Strict Request Body Size Limits (max 10KB to defend against DoS)
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 5. Safe Request Logger (Logs method & clean path only; no credentials or bodies)
if (NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.baseUrl}${req.path}`);
    next();
  });
}

// 6. Mount Root & API Routes
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    service: 'portfolio-backend-api',
    status: 'operational',
    endpoints: {
      health: '/api/health',
      contact: '/api/contact'
    }
  });
});

app.use('/api', healthRoutes);
app.use('/api', contactRoutes);

// 7. Centralized Fallback & Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

// Attempt database schema initialization and start server on 0.0.0.0 for Railway
initDatabase().finally(() => {
  app.listen(PORT, HOST, () => {
    console.log(`🚀 Portfolio backend server running in ${NODE_ENV} mode on http://${HOST}:${PORT}`);
    console.log(`📡 Health-check API: http://localhost:${PORT}/api/health`);
    console.log(`📩 Contact submission API: http://localhost:${PORT}/api/contact`);
    console.log(`🛡️ Rate limiting and Helmet security headers active.`);
  });
});

export default app;
