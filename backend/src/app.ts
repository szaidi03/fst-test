import "reflect-metadata";
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { AppDataSource } from './data-source';
import authRoutes from './routes/auth.routes';
import surveyRoutes from './routes/survey.routes';
import responseRoutes from './routes/response.routes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/auth', authRoutes);
app.use('/surveys', surveyRoutes);
app.use(responseRoutes);

// Basic route
app.get('/', (req, res) => {
    res.json({
        message: 'CDC Survey Management API is running!',
        version: '1.0.0',
        status: 'healthy'
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        database: AppDataSource.isInitialized ? 'connected' : 'disconnected'
    });
});

// Initialize Database and Start Server
AppDataSource.initialize()
    .then(() => {
        console.log("✅ Data Source has been initialized!");
        console.log(`📊 Database: ${process.env.DB_NAME}`);

        app.listen(port, () => {
            console.log(`🚀 Server running on port ${port}`);
            console.log(`📍 API URL: http://localhost:${port}`);
            console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
        });
    })
    .catch((err) => {
        console.error("❌ Error during Data Source initialization:", err);
        process.exit(1);
    });

export default app;
