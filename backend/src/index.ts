import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'TrendBite Backend is running' });
});

import apiRoutes from './routes';
app.use('/api', apiRoutes);


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
