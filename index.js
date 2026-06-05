import express from 'express';
import { config } from 'dotenv';
import pool from './app/db/database.js';
config();

const app = express();
const port = process.env.PORT || 6500;

async function connectDB() {
    try {
        const client = await pool.connect();

        console.log("Connected to PostgreSQL");

        client.release()
    } catch(error) {
        console.log("Database connection failed");
        console.error(error);
        process.exit(1);
    }
}

await connectDB();

app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
})
