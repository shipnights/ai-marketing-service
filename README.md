# AI Marketing Service

A FastAPI + DynamoDB backend, a Next.js web app and a pytest suite for a personal
social-media and paid-ads marketing tool. You connect ad accounts and see spend and
performance for Google, Meta, TikTok and Reddit in one place.

It has no LLM or AI-model features: nothing in it calls a model API. The earlier idea of
generating audience analysis, post ideas and copy with the Claude API is out of scope (see
[ROADMAP.md](ROADMAP.md)); the name of the repository is historical.

It is a side project, built by one person and meant to be run by one person on their own machine.
There is no billing, no plans and no usage metering, and it has no live deployment.

Registration is still the original four-step wizard and creates a team, which here is simply
your one personal workspace. The code underneath is multi-user, but nothing in this repository
sets up more than one owner.

## What works today

- **Backend** (`ai-marketing-service-backend/`): four-step registration, login, token refresh,
  email verification and password reset (Argon2, JWT), project create/activate/archive,
  ad-platform OAuth connections with encrypted token storage, and a unified ad-stats engine
  with four read-only connectors (Google, Meta, TikTok, Reddit).
- **Frontend** (`ai-marketing-service-frontend/`): sign-in and a four-step registration wizard, a
  project dashboard, and the ad-accounts and integrations pages.
- **Tests** (`ai-marketing-service-tests/`): a pytest suite that runs against a mocked DynamoDB
  (moto), so it needs no AWS account and no API keys.

## What is not built yet

Still open: scheduled ad sync, alerts, revenue attribution, scheduling and publishing posts,
and the frontend pages for Posts, Schedule and Analytics. [ROADMAP.md](ROADMAP.md) lists the remaining
work in order, and the checklists in each sub-folder's README show what is done and what is open.

## Built with

Python 3.12, FastAPI, Uvicorn, boto3 and DynamoDB, PyJWT, Argon2, structlog, slowapi.
Next.js 16, React 19 and TypeScript on the front end. pytest, moto and Playwright for tests.

## Run it

You need Python 3.12 and Node.js 20 or newer. No Docker and no AWS account are needed: a local
[moto](https://github.com/getmoto/moto) server stands in for DynamoDB.

```bash
# 1. Local DynamoDB stand-in, on http://localhost:8001 (keeps data in memory)
pip install "moto[server]"
moto_server -p 8001

# 2. Backend, on http://localhost:8000 (in a second terminal)
cd ai-marketing-service-backend
pip install -r requirements.txt
cp .env.example .env
python scripts/create_tables.py
uvicorn app.main:app --reload --port 8000

# 3. Frontend, on http://localhost:3000
cd ../ai-marketing-service-frontend
cp .env.example .env.local
npm install
npm run dev
```

The ad platforms need your own developer credentials, set in `.env`. Without them the connectors
cannot be exercised end to end. See `ai-marketing-service-backend/.env.example` for every
setting. No real keys are in this repository. The moto server starts empty each time, so run
`python scripts/create_tables.py` again after restarting it.

## Run the tests

```bash
cd ai-marketing-service-tests
pip install -r requirements.txt
pip install -e ../ai-marketing-service-backend   # or set PYTHONPATH to the backend folder
pytest backend/
```

On Python 3.12 the backend suite takes under two minutes: 480 pass, 34 are marked as expected
failures (`xfail`) and none fail (run on 19 November 2026, after the billing code was removed).

## Repository layout

| Path | What it is |
|---|---|
| `ai-marketing-service-backend/` | FastAPI API, DynamoDB single-table access layer, ad connectors |
| `ai-marketing-service-frontend/` | Next.js web app |
| `ai-marketing-service-tests/` | pytest, Jest and Playwright test project, plus its TODO list |
| `MARKETING_PLATFORM_LOGIC.md` | the original build plan for the organic-content platform (its AI features are out of scope) |
| `ADS_STATS_LOGIC.md` | design and phase plan for ads and unified stats |

## History of this repository

The three folders began as three separate repositories, each uploaded as a single commit on
19 March 2026. They were combined into this repository in November 2026, so the commit history
here is short and starts on 10 November 2026.

## License

[MIT](LICENSE).
