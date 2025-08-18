# app/transcriber.py

import whisper
import os
import shutil

if not shutil.which("ffmpeg"):
    print("❌ FFmpeg not found — please install it and make sure it's in your PATH.")

def transcribe_audio(filepath="sessions/last.wav"):
    print("🧠 Starting transcription for:", filepath)

    if not os.path.exists(filepath):
        print("❌ File not found:", filepath)
        return "[Error: audio file not found]"

    print("🔄 Loading Whisper model...")
    try:
        model = whisper.load_model("base")
    except Exception as e:
        print("❌ Failed to load Whisper model:", str(e))
        return f"[Error loading model: {e}]"

    print("📣 Transcribing audio...")
    try:
        result = model.transcribe(filepath, verbose=True)
    except Exception as e:
        print("❌ Transcription failed:", str(e))
        return f"[Error during transcription: {e}]"

    print("✅ Transcription complete.")
    print("📝 Text:\n", result["text"][:500], "..." if len(result["text"]) > 500 else "")
    return result["text"]