# Backend - Testing Automation

Backend API built with FastAPI, Playwright, and MCP.

## Setup
the setup of backend divided into multiple parts
- virtual env
- backend
- database
- coder-server

### 1. Backend Setup

1. Install uv (if not already installed):
   ```bash
   pip install uv
   ```

2. Install dependencies:
   ```bash
   uv sync
   ```
4. Activate virtual environment:
   ```bash
   source .venv/bin/activate
   .venv\Scripts\activate
   ```
5. Install Playwright browsers:
   ```bash
   playwright install chromium
   ```
   if there's a problem in `SELF_SIGNED_CERT_IN_CHAIN` run
   ```bash
   NODE_TLS_REJECT_UNAUTHORIZED=0
   playwright install chromium
   ```
6. Fill environment variables
   ```bash
   cp .env.example .env
   ```
7. Run the server:
   ```bash
   uv run uvicorn api.main:app --reload --port 8000 --log-level debug
   ```

### 2. DB Setup (Supabase)
1. Create a new project at [Supabase](https://supabase.com/).
2. Navigate to the database section and select "TransactionPool" as the connection type.
3. Copy the connection environment variables to use in your `.env` file.

#### Environment Variables

Set the following in your `.env` file:
```
CHAT_DB_CONNECT_USER=
CHAT_DB_CONNECT_HOST=aws-1-eu-north-1.pooler.supabase.com
CHAT_DB_CONNECT_PASSWORD=
```

### 3. Code Server
1. Install it
   ```bash
   curl -fsSL https://code-server.dev/install.sh | sh
   ```
2. Run it
   ```
   # keep vscode server files inside project
   mkdir .vscode
   mkdir .vscode/data
   mkdir .vscode/extensions
   # run vscode on our customer configuration
   code-server  --config ./vscode_config.yaml --extensions-dir ./.vscode/extensions --user-data-dir ./.vscode/data repos/
   ```
   this will run server on port `8001` you can change it by changing  `vscode_config.yaml` 
   also it serve all files in repos "that's not best-practice" but will be good for our case


## Structure

- `api/` - FastAPI application and routes
- `db/` - Database files and logic
- `core/` - Core business logic (browser manager, MCP integration, etc.)

## Database

The application uses PostgreSQL (Supabase) for storing chat data. The database schema includes:

### Chat Database (`db/chat/`)

**Database Operations:**
- **Initialize database:** The schema is generated automatically on first run using `init_db()`.
- **Seed database:** Populate the database with sample data by running:
  ```
  python -m db.chat.seed
  ```
- **Reset and seed database:** Drop all tables, recreate the schema, and seed with sample data by running:
  ```
  python -m db.chat.reset_and_seed
  ```

**Connecting to Supabase:**
