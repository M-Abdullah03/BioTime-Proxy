# BioTime CORS Proxy

A simple proxy server to bypass CORS restrictions when accessing BioTime device from the browser.

## Why This Is Needed

- **BioTime device** doesn't send CORS headers
- **Browser** blocks cross-origin requests for security
- **Deployed backend** can't access localhost
- **Solution**: Small proxy on local PC that adds CORS headers

## Installation

```bash
cd biotime-proxy
npm install
```

## Running

```bash
npm start
```

The proxy will run on `http://localhost:3120` and forward all requests to `http://localhost:5110` (BioTime device).

## How It Works

1. Frontend sends request to `http://localhost:3120`
2. Proxy forwards to `http://localhost:5110` (BioTime)
3. Proxy adds CORS headers to response
4. Browser receives response without CORS errors

## Configuration

Edit `index.js` if your BioTime device runs on a different port:

```javascript
const biotimeUrl = `http://localhost:5110${req.path}`; // Change 5110 if needed
```

## Auto-Start on Windows

Create `start-biotime-proxy.bat`:
```batch
@echo off
cd /d D:\path\to\biotime-proxy
npm start
pause
```

Place shortcut in: `shell:startup`
# BioTime-Proxy
# BioTime-Proxy
