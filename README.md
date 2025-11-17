# GenAI Software Testing Platform

An interface and tutorial platform for Generative AI-powered software testing automation. This project provides a modern web interface and API for creating, managing, and executing automated tests using AI capabilities.

## Overview

This platform combines the power of:
- **FastAPI** - Modern Python web framework for the backend API
- **Playwright** - Browser automation for end-to-end testing
- **MCP (Model Context Protocol)** - AI model integration for intelligent test generation
- **React + TypeScript** - Modern frontend interface with Tailwind CSS

## Project Structure

```
genai-sw-testing-base/
├── backend/          # FastAPI backend application
│   ├── api/         # API routes and endpoints
│   ├── core/        # Core business logic (browser manager, MCP integration)
│   ├── db/          # Database files and logic
│   └── pyproject.toml
├── frontend/         # React frontend application
│   ├── src/         # Source code
│   └── package.json
└── README.md
```

## Prerequisites

- **Python 3.11** - Required for backend
- **Node.js** (v18+) - Required for frontend
- **pnpm** - Package manager for frontend (or npm/yarn)
- **uv** - Python package manager (will be installed if needed)

## Quick Start

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install uv (if not already installed):**
   ```bash
   pip install uv
   ```

3. **Install dependencies:**
   ```bash
   uv sync
   ```

4. **Activate virtual environment:**
   ```bash
   # On Linux/Mac:
   source .venv/bin/activate
   
   # On Windows:
   .venv\Scripts\activate
   ```

5. **Install Playwright browsers:**
   ```bash
   playwright install chromium
   ```
   
   If you encounter `SELF_SIGNED_CERT_IN_CHAIN` error:
   ```bash
   NODE_TLS_REJECT_UNAUTHORIZED=0 playwright install chromium
   ```

6. **Run the backend server:**
   ```bash
   uv run uvicorn api.main:app --reload --port 8000 --log-level debug
   ```
   
   Or use the shortcut:
   ```bash
   uv run serve
   ```

   The API will be available at `http://localhost:8000`
   - API Documentation: `http://localhost:8000/docs`
   - Health Check: `http://localhost:8000/health`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```
   
   Or if using npm:
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   pnpm dev
   ```
   
   Or if using npm:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173` (default Vite port)

4. **Build for production:**
   ```bash
   pnpm build
   ```

5. **Preview production build:**
   ```bash
   pnpm preview
   ```

## Running the Full Stack

To run both frontend and backend simultaneously:

1. **Terminal 1 - Backend:**
   ```bash
   cd backend
   uv run serve
   ```

2. **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   pnpm dev
   ```

## Technology Stack

### Backend
- **FastAPI** - Web framework
- **Playwright** - Browser automation
- **MCP** - Model Context Protocol
- **Supabase** - Database (PostgreSQL)
- **SQLModel** - Database ORM
- **Uvicorn** - ASGI server
- **Loguru** - Logging
- **Code-Server** - Serving editor embedded in Browser

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **TanStack Query** - Data fetching
- **Axios** - HTTP client
- **React Markdown** - Markdown rendering

## Development

### Backend Development

- API routes are in `backend/api/`
- Core business logic is in `backend/core/`
- Database models and logic are in `backend/db/`

### Frontend Development

- Source code is in `frontend/src/`
- Components are in `frontend/src/components/`
- The `@/` alias maps to `frontend/src/`

### Environment Variables

You may need to configure environment variables for:
- Database connection (Supabase)
- MCP server endpoints
- API keys for AI services

Create `.env` files in respective directories as needed.

### API Documentation

Once the backend is running, visit:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

