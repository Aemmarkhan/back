import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 PUT YOUR OPENROUTER KEY HERE
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;


app.post("/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.json({ reply: "" });

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "mistralai/devstral-2512:free",
          messages: [
            {
              role: "system",
              content: `
You are an AI assistant named Idiot.

STRICT RULES:
- Give SHORT answers only
- Use bullet points
- Max 6 bullets
- No jokes
- No sarcasm
- No emojis
- No long explanations
- Write like clean handwritten notes
- Exam / revision friendly
`
            },
            {
              role: "user",
              content: message
            }
          ],
          temperature: 0.2
        })
      }
    );

    const data = await response.json();
    const reply =
      data?.choices?.[0]?.message?.content?.trim() || "No answer.";

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.json({ reply: "Error. Try again." });
  }
});

app.listen(3002, () => {
  console.log("✅ Idiot AI running at http://localhost:3002");
});
