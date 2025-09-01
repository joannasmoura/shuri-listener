# app/main.py

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, JSONResponse
# from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
import uvicorn

from .recorder import start_recording, stop_recording
from .transcriber import transcribe_audio
from .summarizer import summarize_text

app = FastAPI()
templates = Jinja2Templates(directory="app/templates")

# app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/", response_class=HTMLResponse)
async def index(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})


@app.post("/api/record/start")
async def start():
    start_recording()
    return JSONResponse({"status": "recording started"})


@app.post("/api/record/stop")
async def stop():
    stop_recording()
    transcript = transcribe_audio()
    return JSONResponse({"status": "recording stopped", "transcript": transcript})


@app.post("/api/summarize")
async def summarize(request: Request):
    data = await request.json()
    transcript = data.get("transcript", "")
    summary = summarize_text(transcript)
    return JSONResponse({"summary": summary})


if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)