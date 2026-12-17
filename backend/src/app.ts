import express from 'express';
import healthRoute from './routes/health.router';

const app = express();

app.use(express.json());

app.use('/api/v1/health', healthRoute);

export default app;
