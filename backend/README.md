# Backend - Testing Automation

Backend API built with FastAPI, Playwright, and MCP.

## Setup

1. Install uv (if not already installed):
   ```bash
   pip install uv
   ```

2. Install dependencies:
   ```bash
   uv sync
   ```
3. Activate virtual environment:
   ```bash
   source .venv/bin/activate
   .venv\Scripts\activate
   ```
4. Install Playwright browsers:
   ```bash
   playwright install chromium
   ```
   if there's a problem in `SELF_SIGNED_CERT_IN_CHAIN` run
   ```bash
   NODE_TLS_REJECT_UNAUTHORIZED=0
   playwright install chromium
   ```
5. Run the server:
   ```bash
   uv run uvicorn api.main:app --reload --port 8000 --log-level debug
   ```

## Structure

- `api/` - FastAPI application and routes
- `db/` - Database files and logic
- `core/` - Core business logic (browser manager, MCP integration, etc.)

