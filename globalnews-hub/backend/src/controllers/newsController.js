const axios = require('axios');

// Continent → country/region query mapping
const CONTINENT_QUERIES = {
  asia: { country: 'in', query: 'India OR Asia' },
  europe: { country: 'gb', query: 'Europe' },
  'north-america': { country: 'us', query: 'United States OR Canada OR Mexico' },
  'south-america': { country: 'ar', query: 'Brazil OR Argentina OR South America' },
  africa: { country: 'za', query: 'Africa OR Nigeria OR Kenya OR Egypt' },
  australia: { country: 'au', query: 'Australia OR New Zealand' },
};

// Category keyword matching
const CATEGORY_KEYWORDS = {
  Finance: ['stock', 'market', 'economy', 'gdp', 'inflation', 'bank', 'rupee', 'dollar', 'trade', 'finance', 'budget', 'investment', 'crypto', 'bitcoin', 'recession', 'fiscal'],
  Sports: ['cricket', 'football', 'soccer', 'ipl', 'olympic', 'tennis', 'hockey', 'basketball', 'medal', 'tournament', 'league', 'match', 'player', 'sport', 'athlete', 'championship'],
  Entertainment: ['movie', 'film', 'bollywood', 'hollywood', 'celebrity', 'music', 'award', 'actor', 'actress', 'oscar', 'grammy', 'netflix', 'streaming', 'series', 'entertainment'],
  Defence: ['army', 'military', 'missile', 'war', 'defence', 'defense', 'nato', 'soldier', 'weapon', 'airforce', 'navy', 'border', 'terrorism', 'attack', 'security', 'nuclear'],
  Polity: ['government', 'election', 'parliament', 'minister', 'president', 'prime minister', 'policy', 'political', 'vote', 'party', 'congress', 'senate', 'law', 'constitution', 'democracy'],
  Health: ['covid', 'virus', 'vaccine', 'hospital', 'doctor', 'health', 'disease', 'cancer', 'medicine', 'who', 'pandemic', 'drug', 'treatment', 'patient', 'clinic', 'mental health'],
  Environment: ['climate', 'environment', 'pollution', 'carbon', 'renewable', 'solar', 'ocean', 'forest', 'biodiversity', 'earthquake', 'flood', 'drought', 'emission', 'green', 'sustainable'],
};

function categorizeArticle(article) {
  const text = `${article.title || ''} ${article.description || ''}`.toLowerCase();
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(kw => text.includes(kw))) return category;
  }
  return 'Other';
}

// Simple extractive summarizer
function extractiveSummarize(text, maxSentences = 2) {
  if (!text) return '';
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  return sentences.slice(0, maxSentences).join(' ').trim();
}

// Anthropic AI summarizer (if API key available)
async function aiSummarize(title, description, content) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  try {
    const Anthropic = require('@anthropic-ai/sdk');
    const client = new Anthropic.default({ apiKey: process.env.ANTHROPIC_API_KEY });
    const inputText = `${title}. ${description || ''} ${content ? content.substring(0, 800) : ''}`;
    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 100,
      messages: [{ role: 'user', content: `Summarize this news in 2 concise sentences (max 40 words): ${inputText}` }],
    });
    return message.content[0]?.text?.trim() || null;
  } catch (e) {
    return null;
  }
}

async function fetchNews(req, res) {
  try {
    const { continent = 'asia', category, q, page = 1, pageSize = 12 } = req.query;
    const continentConfig = CONTINENT_QUERIES[continent] || CONTINENT_QUERIES.asia;
    const apiKey = process.env.NEWS_API_KEY;

    if (!apiKey) {
      // Return mock data if no API key
      return res.json(getMockNews(continent, category, q));
    }

    let url, params;
    const searchQuery = q || continentConfig.query;

    if (q) {
      url = 'https://newsapi.org/v2/everything';
      params = { q: searchQuery, language: 'en', sortBy: 'publishedAt', page, pageSize, apiKey };
    } else {
      url = 'https://newsapi.org/v2/top-headlines';
      params = { country: continentConfig.country, language: 'en', page, pageSize, apiKey };
    }

    const response = await axios.get(url, { params, timeout: 8000 });
    let articles = response.data.articles || [];

    // Filter out removed articles
    articles = articles.filter(a => a.title && a.title !== '[Removed]' && a.url);

    // Categorize and summarize
    const processed = await Promise.all(articles.map(async (article) => {
      const cat = categorizeArticle(article);
      let summary = extractiveSummarize(article.description || article.content);
      // Only AI-summarize first 3 articles to save costs
      return {
        id: Buffer.from(article.url).toString('base64').slice(0, 16),
        title: article.title,
        url: article.url,
        source: article.source?.name || 'Unknown',
        category: cat,
        summary: summary || article.description?.slice(0, 150) || 'No summary available.',
        image: article.urlToImage,
        publishedAt: article.publishedAt,
        author: article.author,
      };
    }));

    // Filter by category if specified
    const filtered = category && category !== 'all'
      ? processed.filter(a => a.category.toLowerCase() === category.toLowerCase())
      : processed;

    res.json({
      articles: filtered,
      totalResults: response.data.totalResults,
      page: Number(page),
      pageSize: Number(pageSize),
    });

  } catch (error) {
    console.error('News fetch error:', error.message);
    if (error.response?.status === 401) {
      return res.status(401).json({ error: 'Invalid NewsAPI key' });
    }
    if (error.response?.status === 429) {
      return res.status(429).json({ error: 'NewsAPI rate limit exceeded' });
    }
    // Fallback to mock data
    res.json(getMockNews(req.query.continent, req.query.category, req.query.q));
  }
}

function getMockNews(continent = 'asia', category, q) {
  const mockArticles = [
    { title: 'India Achieves Record GDP Growth in Q3 2025', source: 'Economic Times', category: 'Finance', summary: 'India recorded its highest quarterly GDP growth in a decade, driven by robust manufacturing and services sectors. Analysts credit government infrastructure spending and strong exports.', image: null, publishedAt: new Date().toISOString(), url: 'https://example.com/1' },
    { title: 'Champions Trophy: India vs Pakistan Final Set for Tomorrow', source: 'Cricinfo', category: 'Sports', summary: 'The much-anticipated cricket final between India and Pakistan is set for tomorrow in Dubai. Both teams have won all their group stage matches convincingly.', image: null, publishedAt: new Date(Date.now() - 3600000).toISOString(), url: 'https://example.com/2' },
    { title: 'Bollywood Blockbuster Crosses ₹500 Crore Mark Globally', source: 'Bollywood Hungama', category: 'Entertainment', summary: 'The latest action thriller has become the fastest Bollywood film to cross the ₹500 crore mark worldwide. It has broken several opening week records.', image: null, publishedAt: new Date(Date.now() - 7200000).toISOString(), url: 'https://example.com/3' },
    { title: 'India Tests New Hypersonic Missile Successfully', source: 'The Hindu', category: 'Defence', summary: 'DRDO successfully tested a new hypersonic missile capable of carrying multiple warheads. The test was conducted from Odisha coast and all parameters were met.', image: null, publishedAt: new Date(Date.now() - 10800000).toISOString(), url: 'https://example.com/4' },
    { title: 'Parliament Passes Landmark Digital Privacy Bill', source: 'NDTV', category: 'Polity', summary: 'The Indian Parliament passed the Digital Personal Data Protection Amendment Bill. The law introduces stricter penalties for data breaches and mandates consent-based data usage.', image: null, publishedAt: new Date(Date.now() - 14400000).toISOString(), url: 'https://example.com/5' },
    { title: 'WHO Declares New Respiratory Illness as Public Health Emergency', source: 'Reuters', category: 'Health', summary: 'The World Health Organization has declared a new respiratory illness as a public health emergency of international concern. Governments urged to ramp up surveillance and preparedness.', image: null, publishedAt: new Date(Date.now() - 18000000).toISOString(), url: 'https://example.com/6' },
    { title: 'Amazon Deforestation Hits 5-Year Low Thanks to New Policies', source: 'BBC', category: 'Environment', summary: 'Brazil reported the lowest rate of Amazon deforestation in five years, attributing the decline to stricter enforcement and indigenous land protections. Environmentalists cautiously optimistic.', image: null, publishedAt: new Date(Date.now() - 21600000).toISOString(), url: 'https://example.com/7' },
    { title: 'Startup Raises $200M to Build AI-Powered Smart Cities', source: 'TechCrunch', category: 'Other', summary: 'A Bangalore-based startup closed a $200 million Series C round to expand its AI-driven smart city platform. Investors include major global venture funds.', image: null, publishedAt: new Date(Date.now() - 25200000).toISOString(), url: 'https://example.com/8' },
    { title: 'Stock Markets Rally as Inflation Data Beats Expectations', source: 'Bloomberg', category: 'Finance', summary: 'Asian markets surged after inflation figures came in below forecasts, boosting hopes for rate cuts. The Sensex closed up 1.4% while Nifty hit a new record.', image: null, publishedAt: new Date(Date.now() - 28800000).toISOString(), url: 'https://example.com/9' },
    { title: 'Olympic Qualification: India Secures 12 Berths in Athletics', source: 'Sports Today', category: 'Sports', summary: 'Indian athletes secured 12 Olympic qualification spots in track and field events across the Asian qualification meet. This is the highest ever for India in athletics.', image: null, publishedAt: new Date(Date.now() - 32400000).toISOString(), url: 'https://example.com/10' },
    { title: 'New Study Links Ultra-Processed Foods to Early Mortality', source: 'Lancet', category: 'Health', summary: 'A landmark 30-year study found strong correlations between ultra-processed food consumption and increased risk of early mortality. Researchers recommend reducing intake to under 20% of diet.', image: null, publishedAt: new Date(Date.now() - 36000000).toISOString(), url: 'https://example.com/11' },
    { title: 'India-EU Free Trade Agreement Talks Enter Final Stage', source: 'LiveMint', category: 'Polity', summary: 'Negotiations for a comprehensive India-EU Free Trade Agreement have entered their final round. Officials expect a deal to be signed within six months covering goods, services, and investment.', image: null, publishedAt: new Date(Date.now() - 39600000).toISOString(), url: 'https://example.com/12' },
  ];

  const filtered = category && category !== 'all'
    ? mockArticles.filter(a => a.category.toLowerCase() === category.toLowerCase())
    : q
    ? mockArticles.filter(a => a.title.toLowerCase().includes(q.toLowerCase()) || a.summary.toLowerCase().includes(q.toLowerCase()))
    : mockArticles;

  return {
    articles: filtered.map((a, i) => ({ ...a, id: `mock_${i}`, author: 'Staff Reporter' })),
    totalResults: filtered.length,
    page: 1,
    pageSize: 12,
    isMock: true,
  };
}

module.exports = { fetchNews };
