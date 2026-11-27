POST /api/twin/chat
{"message":"...", "context":{"recoveryStatus":"recovery","personality":"...","userHistory":[]}}
→ {"response":"..."}
POST /api/twin/simulate
{"decision":"...","context":{"recoveryStatus":"recovery","currentStreak":30}}
→ {"goodPath":"...","badPath":"..."}
Errors: 400, 405, 503, 405, 500. Keys: OPENAI_API_KEY server-side only.