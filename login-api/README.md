# Login API

Minimal FastAPI service: SQLite + seed user + `/login` endpoint returning a JWT.

## Setup

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Run

```bash
uvicorn main:app --reload
```

The seed user is created on startup:

- email: `admin@example.com`
- password: `admin123`

## Usage

```bash
curl -X POST http://localhost:8000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

Docs: http://localhost:8000/docs
