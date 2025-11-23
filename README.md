# GenAI Software Testing Platform

An interface and tutorial platform for Generative AI-powered software testing automation. This project provides a modern web interface and API for creating, managing, and executing automated tests using AI capabilities.

## Note
- this interface made before genai lab -- so you need to recopy files from it
- feel free to change anything
- `Important Inject Your Solution` section will guid how to replace backend main function
- 95% frontend done using AI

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
│   ├── core/        # Core business logic (browser session, etc...) (eg. lab genai could be here)
│   ├── db/          # Database files and logic (for storing chat history in supabase)
│   └── pyproject.toml
├── frontend/         # React frontend application
│   ├── src/         # Source code
│   └── package.json
└── README.md
```

## Important Inject Your Solution

   1. In `backend/api/messages.py`, customize the API endpoint to stream output to the frontend according to your application's requirements. You can modify the logic within the endpoint to suit your specific data handling or streaming mechanism.

   2. In `backend/main.py`, update the browser launch logic to utilize `browser_manager` as demonstrated in last lab. Replace the manual browser setup with code that initializes and manages the browser instance through the `browser_manager` utility.

      For example, replace:
      ```py
      async def launch_browser():
         global browser, page
         playwright = await async_playwright().start()
         browser = await playwright.chromium.launch(headless=True)
         context = await browser.new_context(viewport={"width": 1200, "height": 1200})
         page = await context.new_page()
         await page.goto("http://google.com")

      @app.on_event("startup")
      async def startup_event():
         await launch_browser()
      ```
      with logic that delegates browser lifecycle management to `browser_manager` as outlined in the lab.



## Prerequisites

- **Python 3.11** - Required for backend
- **Node.js** (v18+) - Required for frontend
- **pnpm** - Package manager for frontend (or npm/yarn)
- **uv** - Python package manager (will be installed if needed)

## Quick Start

### Backend Setup
   see the `backend/readme.md`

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

Create `.env` files in respective directories as needed.

### API Documentation

Once the backend is running, visit:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

