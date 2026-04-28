const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDB } = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_change_in_production';

async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const db = getDB();
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(name, email, hashedPassword);

    const token = jwt.sign({ id: result.lastInsertRowid, name, email }, JWT_SECRET, { expiresIn: '30d' });
    res.status(201).json({ token, user: { id: result.lastInsertRowid, name, email } });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const db = getDB();
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '30d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
}

function getBookmarks(req, res) {
  try {
    const db = getDB();
    const bookmarks = db.prepare('SELECT * FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    res.json({ bookmarks });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bookmarks' });
  }
}

function addBookmark(req, res) {
  try {
    const { articleUrl, articleTitle, articleSource, articleImage, articleCategory, articleDescription } = req.body;
    if (!articleUrl || !articleTitle) return res.status(400).json({ error: 'articleUrl and articleTitle required' });

    const db = getDB();
    try {
      db.prepare(`
        INSERT INTO bookmarks (user_id, article_url, article_title, article_source, article_image, article_category, article_description)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(req.user.id, articleUrl, articleTitle, articleSource, articleImage, articleCategory, articleDescription);
      res.status(201).json({ success: true, message: 'Bookmark added' });
    } catch (e) {
      if (e.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'Article already bookmarked' });
      }
      throw e;
    }
  } catch (err) {
    res.status(500).json({ error: 'Failed to add bookmark' });
  }
}

function removeBookmark(req, res) {
  try {
    const db = getDB();
    const articleUrl = Buffer.from(req.params.id, 'base64').toString('utf8');
    db.prepare('DELETE FROM bookmarks WHERE user_id = ? AND article_url = ?').run(req.user.id, articleUrl);
    res.json({ success: true, message: 'Bookmark removed' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove bookmark' });
  }
}

function getProfile(req, res) {
  const db = getDB();
  const user = db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
}

module.exports = { register, login, getBookmarks, addBookmark, removeBookmark, getProfile };
