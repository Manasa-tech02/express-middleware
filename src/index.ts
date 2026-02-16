import express, { Application, Request, Response } from 'express';
import cors from 'cors';

import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
dotenv.config();

import { logger } from './middleware/logger';
import { errorHandler } from './middleware/errorHandler';
import demoRoutes from './routes/demoRoutes';

const app: Application = express();
const PORT = process.env.PORT || 3001; // Using 3001 to avoid conflict with your other app

// --- 1. Third-Party Middleware (Security & Logging) ---
app.use(helmet());      // Security Headers
app.use(cors());        // Allow Cross-Origin requests
app.use(morgan('dev')); // Logger (formatted)

// --- 2. Built-in Middleware (Parsing) ---
app.use(express.json()); // Parses incoming JSON bodies

// --- 3. Custom Application-Level Middleware ---
app.use(logger); // Our manual logger runs for EVERY request

// --- 4. Routes ---
// Mount the demo routes at /api
app.use('/api', demoRoutes);

// Root route
app.get('/', (req: Request, res: Response) => {
    res.send('Server is running! Try /api/public or /api/protected');
});

// --- 5. Error Handling Middleware (MUST be last) ---
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
