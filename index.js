import express, { json } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3120; // Changed from 3120 to avoid ad blocker

// Enable CORS for all origins
app.use(cors());
app.use(express.json());

// Simple proxy - forwards all requests to BioTime device
app.all('*', async (req, res) => {
  // Use req.url to include query parameters (e.g., ?page=1&page_size=500)
  const biotimeUrl = `http://localhost:5110${req.url}`;

  console.log(`${req.method} ${req.url} -> ${biotimeUrl}`);

  try {
    const fetch = (await import('node-fetch')).default;

    const options = {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
        ...(req.headers.authorization && { Authorization: req.headers.authorization }),
      },
    };

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      options.body = JSON.stringify(req.body);
    }

    const response = await fetch(biotimeUrl, options);
    const data = await response.json();
    // Log pagination info for debugging
    if (req.path.includes('/transactions/')) {
      console.log(`  Response: ${data.data?.length || 0} records, next: ${data.next === null ? 'null' : (data.next ? 'has value' : 'falsy')}`);
    }

    res.status(response.status).json(data);
  } catch (error) {
    console.error('Proxy error:', error.message);
    res.status(500).json({ error: 'Failed to connect to BioTime device' });
  }
});

app.listen(PORT, () => {
  console.log(`BioTime CORS Proxy running on http://localhost:${PORT}`);
  console.log(`Forwarding requests to http://localhost:5110`);
  console.log(`\nIMPORTANT: Configure BioTime API URL in settings as: http://localhost:5110`);
  console.log(`Frontend will automatically use port ${PORT} for proxy requests`);
});
