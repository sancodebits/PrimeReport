const { getDB } = require('../db');

function trackShare(req, res) {
  try {
    const { articleUrl, platform } = req.body;
    if (!articleUrl || !platform) {
      return res.status(400).json({ error: 'articleUrl and platform are required' });
    }

    const db = getDB();

    // Log the share event
    db.prepare('INSERT INTO shares (article_url, platform) VALUES (?, ?)').run(articleUrl, platform);

    // Upsert total count
    db.prepare(`
      INSERT INTO share_counts (article_url, total_count, updated_at)
      VALUES (?, 1, CURRENT_TIMESTAMP)
      ON CONFLICT(article_url) DO UPDATE SET
        total_count = total_count + 1,
        updated_at = CURRENT_TIMESTAMP
    `).run(articleUrl);

    const row = db.prepare('SELECT total_count FROM share_counts WHERE article_url = ?').get(articleUrl);
    res.json({ success: true, shareCount: row?.total_count || 1 });
  } catch (err) {
    console.error('Share error:', err);
    res.status(500).json({ error: 'Failed to track share' });
  }
}

function getShareCount(req, res) {
  try {
    const { articleId } = req.params;
    const articleUrl = Buffer.from(articleId, 'base64').toString('utf8');
    const db = getDB();
    const row = db.prepare('SELECT total_count FROM share_counts WHERE article_url = ?').get(articleUrl);
    res.json({ shareCount: row?.total_count || 0 });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get share count' });
  }
}

module.exports = { trackShare, getShareCount };
