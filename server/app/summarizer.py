# app/summarizer.py

import os
import requests
from dotenv import load_dotenv

load_dotenv()

USE_OPENAI = os.getenv("USE_OPENAI", "false").lower() == "true"
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL_NAME", "llama2")
OLLAMA_HOST = os.getenv("OLLAMA_HOST", "http://localhost:11434")

# Prompt template for local LLaMA/Ollama models
LLAMA_SUMMARY_PROMPT_TEMPLATE = """
You are an expert meeting assistant. Given the following transcript, extract and format the most important information.

Instructions:
- Focus on clarity, brevity, and actionable content.
- Use bullet points to list key discussion points.
- Create a separate section for action items at the end.
- Use markdown-style formatting (e.g., **bold** for names or priorities).

Transcript:
{transcript}

Please format the output like this:

## Key Discussion Points
- ...

## Action Items
- ...
"""

if USE_OPENAI:
    from openai import OpenAI
    client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))



def summarize_text(text: str) -> str:
    print(f"🧠 Using {'OpenAI' if USE_OPENAI else 'Ollama'} for summarization...")

    prompt = (
        LLAMA_SUMMARY_PROMPT_TEMPLATE.format(transcript=text)
        if not USE_OPENAI
        else f"Summarize the following meeting transcript into bullet points and action items:\n\n{text}"
    )

    if USE_OPENAI:
        try:
            response = client.chat.completions.create(
                model="gpt-4",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.4,
                max_tokens=512,
            )
            return response.choices[0].message.content.strip()
        except Exception as e:
            print("❌ OpenAI summarization failed:", e)
            return f"[OpenAI error: {e}]"
    else:
        try:
            response = requests.post(
                f"{OLLAMA_HOST}/api/generate",
                json={
                    "model": OLLAMA_MODEL,
                    "prompt": prompt,
                    "stream": False
                }
            )
            if response.status_code != 200:
                raise RuntimeError(f"HTTP {response.status_code}: {response.text}")

            result = response.json()
            return result["response"].strip()
        except Exception as e:
            print("❌ Ollama summarization failed:", e)
            return f"[Ollama error: {e}]"