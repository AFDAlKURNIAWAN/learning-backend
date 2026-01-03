import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const app = express();
const PORT = process.env.PORT || 3000;

// Validasi environment variables
const URL = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_KEY;

if (!URL || !KEY) {
    console.error('Error: SUPABASE_URL and SUPABASE_KEY must be defined in .env file');
    process.exit(1);
}

const db = createClient(URL, KEY);

// Middleware
// 配置 CORS 以允许前端请求
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));
app.use(express.json());

// Root route
app.get('/', (req, res) => {
    res.json({ message: 'Server is running', status: 'ok' });
});

// Get all blog posts
app.get('/blog', async (req, res) => {
    try {
        const { data, error } = await db.from("blog").select('*');
        
        if (error) {
            console.error('Error fetching data:', error);
            return res.status(500).json({ error: error.message });
        }
        
        res.json({ success: true, data });
    } catch (err) {
        console.error('Unexpected error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Create blog post
app.post('/blog', async (req, res) => {
    const { title, description } = req.body;
    
    // Validasi input
    if (!title || !description) {
        return res.status(400).json({ error: 'title and description are required' });
    }
    
    try {
        const { data, error } = await db.from("blog").insert([{ title, description }]).select();
        
        if (error) {
            console.error('Error inserting data:', error);
            return res.status(500).json({ error: error.message });
        }
        
        res.status(201).json({ success: true, message: 'Blog post created', data });
    } catch (err) {
        console.error('Unexpected error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
