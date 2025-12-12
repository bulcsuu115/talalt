// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
const path = require('path');
const fs = require('fs');


const app = express();
const PORT = process.env.PORT || 10000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';

// PostgreSQL connection
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Initialize database tables
async function initDatabase() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                name VARCHAR(255) NOT NULL,
                class VARCHAR(50) NOT NULL,
                role VARCHAR(50) DEFAULT 'student',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS items (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                category VARCHAR(100) NOT NULL,
                description TEXT NOT NULL,
                location VARCHAR(255) NOT NULL,
                date DATE NOT NULL,
                reporter_id INTEGER REFERENCES users(id),
                reporter_name VARCHAR(255) NOT NULL,
                reporter_class VARCHAR(50) NOT NULL,
                reporter_email VARCHAR(255) NOT NULL,
                reporter_phone VARCHAR(50),
                image_url TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        console.log('✅ Database tables initialized');
    } catch (error) {
        console.error('Database initialization error:', error);
    }
}

initDatabase();

// Create uploads directory for images
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || '*',
    credentials: true
}));
app.use(bodyParser.json({ limit: '10mb' }));
app.use('/uploads', express.static('uploads'));

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static('.'));
}

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Authentication middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Nincs token' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Érvénytelen token' });
        }
        req.user = user;
        next();
    });
}

// Routes

// Register
app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, password, name, studentClass } = req.body;

        // Check if user exists
        const existingUser = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ error: 'Ez az email cím már regisztrálva van' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const role = email === 'admin@iskola.hu' ? 'admin' : 'student';
        const result = await pool.query(
            'INSERT INTO users (email, password, name, class, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, name, class, role, created_at',
            [email, hashedPassword, name, studentClass, role]
        );

        res.status(201).json({
            success: true,
            user: result.rows[0]
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Helytelen email vagy jelszó' });
        }

        const user = result.rows[0];

        // Check password
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Helytelen email vagy jelszó' });
        }

        // Create token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Remove password from response
        delete user.password;

        res.json({
            success: true,
            token,
            user
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
});

// Get current user
app.get('/api/auth/me', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query('SELECT id, email, name, class, role, created_at FROM users WHERE id = $1', [req.user.id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Felhasználó nem található' });
        }

        res.json({ success: true, user: result.rows[0] });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
});

// Get all items
app.get('/api/items', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM items ORDER BY created_at DESC');
        res.json({ success: true, data: result.rows });
    } catch (error) {
        console.error('Get items error:', error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
});

// Add item
app.post('/api/items', authenticateToken, async (req, res) => {
    try {
        const { name, category, description, location, date, reporterName, reporterClass, reporterEmail, reporterPhone, image } = req.body;

        let imageUrl = null;

        // Save image if provided
        if (image) {
            const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
            const buffer = Buffer.from(base64Data, 'base64');
            const filename = `${Date.now()}.jpg`;
            const filepath = path.join(uploadsDir, filename);
            fs.writeFileSync(filepath, buffer);
            imageUrl = `/uploads/${filename}`;
        }

        const result = await pool.query(
            `INSERT INTO items (name, category, description, location, date, reporter_id, reporter_name, reporter_class, reporter_email, reporter_phone, image_url)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
             RETURNING *`,
            [name, category, description, location, date, req.user.id, reporterName, reporterClass, reporterEmail, reporterPhone, imageUrl]
        );

        res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error('Add item error:', error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
});

// Delete item (admin only)
app.delete('/api/items/:id', authenticateToken, async (req, res) => {
    try {
        const itemId = parseInt(req.params.id);

        // Check if user is admin
        if (req.user.role !== 'admin' && req.user.email !== 'admin@iskola.hu') {
            return res.status(403).json({ error: 'Nincs jogosultságod törölni' });
        }

        // Get item to delete image
        const itemResult = await pool.query('SELECT image_url FROM items WHERE id = $1', [itemId]);
        if (itemResult.rows.length === 0) {
            return res.status(404).json({ error: 'Tárgy nem található' });
        }

        const item = itemResult.rows[0];

        // Delete image if exists
        if (item.image_url) {
            const imagePath = path.join(__dirname, item.image_url);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        // Delete item
        await pool.query('DELETE FROM items WHERE id = $1', [itemId]);

        res.json({ success: true });
    } catch (error) {
        console.error('Delete item error:', error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
});

// Catch-all route to serve index.html in production
if (process.env.NODE_ENV === 'production') {
    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, 'index.html'));
    });
}

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🚀 Szerver fut: http://localhost:${PORT}`);
    console.log(`📦 Database: PostgreSQL`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}\n`);
});
