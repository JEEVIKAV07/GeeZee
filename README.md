# GEEZEE Technologies

The GEEZEE website is a React frontend served by a Node.js/Express API.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```sh
npm install
npm run dev
```

Vite runs the website at `http://localhost:5173` and proxies `/api` requests to the Express API at `http://localhost:3001`.

## Production

```sh
npm run build
npm start
```

Set `NODE_ENV=production` to serve the built `dist` frontend from Express. The server uses `PORT` when provided and otherwise listens on port 3001.

## Contact inquiries

`POST /api/contact` validates and stores inquiries as JSON Lines in `server/data/contact-inquiries.jsonl`. Keep this server-side file private, restrict access to the host, and apply an appropriate retention policy before using the form with real customer data. The `/api/health` endpoint provides a basic API health check.
