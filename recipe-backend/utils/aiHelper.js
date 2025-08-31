const axios = require('axios');

exports.getAISuggestions = async (ingredients) => {
  const items = Array.isArray(ingredients) ? ingredients : [];
  const provider = (process.env.AI_PROVIDER || 'gemini').toLowerCase();

  if (!items.length) {
    return [{ title: 'Add some pantry items', steps: ['Go to pantry', 'Add rice, onion, tomato'] }];
  }

  try {
    if (provider === 'openai') {
      const r = await axios.post("https://api.openai.com/v1/chat/completions", {
        model: process.env.OPENAI_MODEL || "gpt-3.5-turbo",
        messages: [{ role: "user", content: `Suggest 2 recipes using ${items.join(', ')}` }]
      }, {
        headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }
      });
      return [r.data.choices[0].message.content];
    }

    if (provider === 'gemini') {
      const r = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || 'gemini-1.5-flash'}:generateContent?key=${process.env.GEMINI_API_KEY}`,
        { contents: [{ parts: [{ text: `Suggest 2 recipes using ${items.join(', ')}` }] }] }
      );
      return [r.data.candidates[0].content.parts[0].text];
    }

    return fallbackRecipes(items);
  } catch (err) {
    console.error("AI error:", err.message);
    return fallbackRecipes(items);
  }
};

function fallbackRecipes(items) {
  return [
    { title: "Quick Stir Fry", steps: [`Use ${items.join(', ')}`, "Cook with oil for 5 mins"] },
    { title: "One Pot Rice", steps: ["Boil rice", `Add ${items.join(', ')}`, "Simmer till done"] }
  ];
}
