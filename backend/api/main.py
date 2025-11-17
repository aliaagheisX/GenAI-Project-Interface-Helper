from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from playwright.async_api import async_playwright
from api.routes import chat, message
import asyncio
import base64

app = FastAPI(title="Testing Automation API", version="0.1.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(chat.router)
app.include_router(message.router)

@app.get("/")
async def root():
    return {"message": "Testing Automation API"}

@app.get("/health")
async def health():
    return {"status": "healthy"}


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

@app.websocket("/ws/stream")
async def websocket_stream(websocket: WebSocket):
    await websocket.accept()
    while True:
        screenshot = await page.screenshot()
        encoded = base64.b64encode(screenshot).decode("utf-8")
        await websocket.send_text(encoded)
        await asyncio.sleep(0.1)  # 10 FPS
