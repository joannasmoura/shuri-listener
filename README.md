# 🐾 Shuri Listener

**Shuri Listener** is a local, privacy-first AI assistant that listens to your meetings, transcribes them using Whisper, and summarizes them using either OpenAI or a fully local LLaMA-based model (via Ollama).  
No bots. No cloud storage. Just your own cat-smart assistant on your desktop.

---

## Features

- Real-time microphone recording
- Transcription with OpenAI Whisper
- Summarization with:
  - OpenAI GPT-4 API _(optional)_
  - Or fully local models like LLaMA3 or Mistral via Ollama
- Local web interface or native desktop app (Electron-ready)
- Audio and transcripts saved locally
- No internet required for local mode

---

## Requirements

- Python 3.9+
- FFmpeg (for Whisper)
- Node.js _(optional — for Electron desktop wrapper)_
- Ollama (for local models)

---

## Setup

\`\`\`bash

# Clone the repo

git clone https://github.com/yourusername/shuri-listener.git
cd shuri-listener

# Create a virtual environment

python3 -m venv venv
source venv/bin/activate # Windows: venv\Scripts\activate

# Install dependencies

pip install -r requirements.txt
\`\`\`

---

## 🎧 Usage

### 1. Start the app

\`\`\`bash
python app/main.py
\`\`\`

Then visit: [http://localhost:8000](http://localhost:8000)

---

### 2. Record and Summarize

- Click **Start Recording**
- Let Shuri listen to your meeting
- Click **Stop**
- Click **Summarize**

You’ll see your transcript and summary right in the UI.

---

## Model Selection

Shuri can use either OpenAI or a local model:

### ➤ To use **OpenAI**:

In `.env`:

\`\`\`env
USE_OPENAI=true
OPENAI_API_KEY=sk-...
\`\`\`

### ➤ To use **local models via Ollama**:

\`\`\`env
USE_OPENAI=false
OLLAMA_MODEL_NAME=llama3
\`\`\`

Run a model:

\`\`\`bash
ollama run llama3
\`\`\`

---

## Project Structure

\`\`\`
shuri-listener/
├── app/
│ ├── main.py # FastAPI server
│ ├── recorder.py # Mic recording
│ ├── transcriber.py # Whisper transcription
│ ├── summarizer.py # GPT/Ollama summarization
│ └── templates/
│ └── index.html # Web UI
├── sessions/ # Audio + transcripts
├── static/ # (optional CSS/JS)
├── .env # Environment config
├── .gitignore
├── README.md
└── requirements.txt
\`\`\`

---

## Models Supported via Ollama

- \`llama3\` - Recommended
- \`mistral\`
- \`mixtral\`
- \`llama2\`
- \`gemma\`

Install Ollama: https://ollama.com/download

---

## 🐱 Why “Shuri Listener”?

> Named after my cat, **Shuri** –  
> a wise, quiet observer who only speaks when it matters.

---

## License

MIT © 2025 Your Name

---

## Credits

- [OpenAI Whisper](https://github.com/openai/whisper)
- [Ollama](https://ollama.com)
- [FastAPI](https://fastapi.tiangolo.com/)
