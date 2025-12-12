const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'your-secret-key-change-this-in-production';

// Setup database using lowdb
const adapter = new FileSync('db.json');
const db = low(adapter);

// Initialize database with default structure
db.defaults({ users: [], items: [], nextItemId: 1 }).write();

// Create uploads directory for images
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use('/uploads', express.static('uploads'));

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
        const existingUser = db.get('users').find({ email }).value();
        if (existingUser) {
            return res.status(400).json({ error: 'Ez az email cím már regisztrálva van' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = {
            id: Date.now().toString(),
            email,
            password: hashedPassword,
            name,
            class: studentClass,
            role: email === 'admin@iskola.hu' ? 'admin' : 'student',
            createdAt: new Date().toISOString()
        };

        db.get('users').push(user).write();

        // Don't send password in response
        const { password: _, ...userWithoutPassword } = user;

        res.status(201).json({
            success: true,
            user: userWithoutPassword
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
        const user = db.get('users').find({ email }).value();
        if (!user) {
            return res.status(401).json({ error: 'Helytelen email vagy jelszó' });
        }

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

        // Don't send password in response
        const { password: _, ...userWithoutPassword } = user;

        res.json({
            success: true,
            token,
            user: userWithoutPassword
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
});

// Get current user
app.get('/api/auth/me', authenticateToken, (req, res) => {
    const user = db.get('users').find({ id: req.user.id }).value();
    if (!user) {
        return res.status(404).json({ error: 'Felhasználó nem található' });
    }

    const { password: _, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
});

// Get all items
app.get('/api/items', (req, res) => {
    const items = db.get('items').value();
    res.json({ success: true, data: items });
});

// Add item
app.post('/api/items', authenticateToken, (req, res) => {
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

        const item = {
            id: db.get('nextItemId').value(),
            name,
            category,
            description,
            location,
            date,
            reporter_id: req.user.id,
            reporter_name: reporterName,
            reporter_class: reporterClass,
            reporter_email: reporterEmail,
            reporter_phone: reporterPhone || null,
            image_url: imageUrl,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };

        db.get('items').push(item).write();
        db.update('nextItemId', n => n + 1).write();

        res.status(201).json({ success: true, data: item });
    } catch (error) {
        console.error('Add item error:', error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
});

// Delete item (admin only)
app.delete('/api/items/:id', authenticateToken, (req, res) => {
    try {
        const itemId = parseInt(req.params.id);

        // Check if user is admin
        if (req.user.role !== 'admin' && req.user.email !== 'admin@iskola.hu') {
            return res.status(403).json({ error: 'Nincs jogosultságod törölni' });
        }

        const item = db.get('items').find({ id: itemId }).value();
        if (!item) {
            return res.status(404).json({ error: 'Tárgy nem található' });
        }

        // Delete image if exists
        if (item.image_url) {
            const imagePath = path.join(__dirname, item.image_url);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        db.get('items').remove({ id: itemId }).write();

        res.json({ success: true });
    } catch (error) {
        console.error('Delete item error:', error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🚀 Szerver fut: http://localhost:${PORT}`);
    console.log(`📦 Adatbázis: db.json`);
    console.log(`🖼️  Képek: uploads/\n`);
});
