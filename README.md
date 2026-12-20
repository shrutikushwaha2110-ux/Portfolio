# Shruti Kushwaha · Developer portfolio

[Live portfolio](https://shrutikushwaha2110-ux.github.io/Portfolio/) · [Résumé](client/public/Shruti-Kushwaha-Resume.pdf) · [API health](https://shruti-portfolio-api.onrender.com/health)

A React portfolio with a cursor-following portrait, filterable project case studies and a conversational guide. The guide can answer common questions in the browser while the backend is unavailable.

![Portfolio home page with the illustrated portrait and internship availability](docs/preview.jpg)

## Explore the implementation

- [Portrait](client/src/components/HeroAvatar.tsx) moves the pupils within the SVG and responds to pointer position.
- [Project gallery](client/src/sections/Projects.tsx) filters six case studies by AI and full-stack work.
- [Chat client](client/src/lib/chatApi.ts) sends recent turns to Express and falls back to local answers on timeouts.
- [Gemini integration](server/src/services/geminiClient.ts) keeps the key server-side. The [portfolio knowledge file](server/src/data/portfolioKnowledge.ts) supplies the facts used in answers.

## Run locally

Use Node.js 24 and npm. Keep the full repository together because the client imports the server’s FAQ responder.

```sh
git clone https://github.com/shrutikushwaha2110-ux/Portfolio.git
cd Portfolio
cd client
npm ci
npm run dev
```

Visit [localhost:5173](http://localhost:5173). To test the API, open another terminal at the repository root:

```sh
cd server
npm ci
npm run dev
```

The [local health endpoint](http://localhost:5174/health) reports whether a key is configured. For generated replies, create `server/.env` from [the template](server/.env.example), set `GEMINI_API_KEY` and restart the server. Without a key the guide uses portfolio FAQs. A configured key alone does not guarantee available quota.

## Verify a change

| Directory | Command | Checks |
| --- | --- | --- |
| `client` | `npm run lint` | React and TypeScript lint rules |
| `client` | `npm run build` | TypeScript and the production Vite bundle |
| `server` | `npm run build && node --test gemini.test.mjs` | Compilation, conversation roles and provider error handling |

## Deployment

[GitHub Actions](.github/workflows/deploy.yml) publishes the client at `/Portfolio/`. The repository variable `VITE_API_BASE_URL` points to the Render API. A new frontend build picks up a changed URL.

[Render](render.yaml) serves the Express app from `server/`. Set `CORS_ORIGIN` to the frontend origin without its path. Keep private keys out of all `VITE_` variables. See [server setup](server/README.md) for API details.

When updating the portfolio, edit [the project data](client/src/data/projects.ts) and the assistant’s knowledge file together.
