const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

module.exports = async (req, res) => {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const { type, payload } = req.body;

    if (type === "replace_meal") {
      const { day, meal, currentName, prefs, customKnowledge } = payload;
      const prompt =
        "תזונאי ילדים מומחה. הצע מנת " + meal + " חלופית לתינוק 8-12 חודשים ליום " + day + ".\n" +
        'המנה הנוכחית היא "' + currentName + '" - הצע משהו שונה לגמרי.\n' +
        (prefs ? "העדפות: " + prefs + ".\n" : "") +
        (customKnowledge ? "מידע נוסף: " + customKnowledge + "\n" : "") +
        "ללא מלח/סוכר/דבש. מנה מזינה ומגוונת.\n" +
        'החזר JSON בלבד, ללא backticks:\n{"name":"שם המנה","ingredients":["מרכיב1","מרכיב2"],"prep":"הכנה קצרה"}';

      const message = await client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 500,
        messages: [{ role: "user", content: prompt }],
      });

      const text = message.content.find((b) => b.type === "text")?.text || "";
      const clean = text.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
      return res.status(200).json(JSON.parse(clean));
    }

    if (type === "export_calendar") {
      const { events, calendarId } = payload;

      const mcpPrompt =
        "Create the following Google Calendar events in calendar ID " +
        calendarId +
        ". Create each one:\n" +
        events
          .map(
            (e, i) =>
              i +
              1 +
              ". title=" +
              e.summary +
              " | start=" +
              e.start.dateTime +
              " | end=" +
              e.end.dateTime +
              " | timezone=Asia/Jerusalem | description=" +
              e.description
          )
          .join("\n") +
        "\nReply only: DONE";

      const message = await client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        mcp_servers: [{ type: "url", url: "https://gcal.mcp.claude.com/mcp", name: "gcal" }],
        messages: [{ role: "user", content: mcpPrompt }],
      });

      return res.status(200).json({ ok: true, response: message.content });
    }

    return res.status(400).json({ error: "Unknown type" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};
