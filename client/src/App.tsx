// src/App.jsx
import { useEffect, useState } from "react";

type Session = {
  id: number;
  timestamp: string;
  summary: string;
};

function App() {
  const [transcript, setTranscript] = useState("");
  const [summary, setSummary] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState("light");
  const [sessions, setSessions] = useState<Session[]>([]);

  // Load theme and sessions from localStorage
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    const storedSessions = JSON.parse(localStorage.getItem("sessions") || "[]");

    setTheme(storedTheme);
    setSessions(storedSessions);
    document.documentElement.classList.toggle("dark", storedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const startRecording = async () => {
    await fetch("/api/record/start", { method: "POST" });
    setTranscript("");
    setSummary("");
    setIsRecording(true);
  };

  const stopRecording = async () => {
    const res = await fetch("/api/record/stop", { method: "POST" });
    const data = await res.json();
    setTranscript(data.transcript);
    setIsRecording(false);
  };

  const summarize = async () => {
    setIsLoading(true);
    const res = await fetch("/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transcript }),
    });
    const data = await res.json();
    setSummary(data.summary);
    setIsLoading(false);

    // Save to localStorage
    const newSession: Session = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      summary: data.summary,
    };
    const updatedSessions: Session[] = [newSession, ...sessions];
    setSessions(updatedSessions);
    localStorage.setItem("sessions", JSON.stringify(updatedSessions));
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          🐾 Shuri Listener
        </h1>
        <div className="flex gap-4 items-center">
          <span className="text-sm">Local AI Assistant</span>
          <button
            onClick={toggleTheme}
            className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded"
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 max-w-screen-xl mx-auto">
        {/* Left Panel – Controls */}
        <section className="md:col-span-1 bg-white dark:bg-gray-800 shadow rounded-xl p-6 space-y-4">
          <h2 className="text-xl font-semibold mb-2">🎙️ Controls</h2>

          {!isRecording ? (
            <button
              onClick={startRecording}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded shadow"
            >
              Start Recording
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded shadow"
            >
              Stop Recording
            </button>
          )}

          <button
            onClick={summarize}
            disabled={!transcript || isLoading}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded shadow ${
              (!transcript || isLoading) && "opacity-50 cursor-not-allowed"
            }`}
          >
            Summarize
          </button>

          {isLoading && (
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div className="bg-blue-500 h-2.5 rounded-full animate-pulse w-full" />
            </div>
          )}

          <div className="text-xs text-gray-500 dark:text-gray-400 pt-2">
            {isRecording && <p>Recording in progress...</p>}
            {!isRecording && transcript && (
              <p>Recording stopped. Ready to summarize.</p>
            )}
          </div>

          {/* Session History */}
          {sessions.length > 0 && (
            <div className="pt-6">
              <h3 className="font-semibold mb-2 text-sm text-gray-700 dark:text-gray-300">
                🕒 Recent Sessions
              </h3>
              <ul className="space-y-1 text-sm max-h-48 overflow-auto">
                {sessions.map((s) => (
                  <li
                    key={s.id}
                    className="border-b border-gray-200 dark:border-gray-600 py-1"
                    onClick={() => {
                      setSummary(s.summary);
                    }}
                  >
                    <div className="font-medium">{s.timestamp}</div>
                    <div className="text-gray-600 dark:text-gray-400 line-clamp-2">
                      {s.summary.slice(0, 100)}...
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Right Panel – Transcript and Summary */}
        <section className="md:col-span-2 space-y-6">
          {/* Transcript */}
          {transcript && (
            <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-100">
                📝 Transcript
              </h2>
              <pre className="text-sm whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                {transcript}
              </pre>
            </div>
          )}

          {/* Summary */}
          {summary && (
            <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-100">
                📌 Summary
              </h2>
              <pre className="text-sm whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                {summary}
              </pre>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
