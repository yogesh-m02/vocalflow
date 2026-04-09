const axios = require("axios");
const config = require("./config");

console.log("🚀 Script started...");

// 🔹 Deepgram: Fetch project info (no balance API available)
async function getDeepgramInfo() {
  try {
    console.log("➡️ Checking Deepgram...");
    
    const res = await axios.get("https://api.deepgram.com/v1/projects", {
      headers: {
        Authorization: `Token ${config.deepgramApiKey}`,
      },
    });

    console.log("✅ Deepgram API Connected");
    console.log("Projects Info:", JSON.stringify(res.data, null, 2));

  } catch (err) {
    console.error("❌ Deepgram error:", err.response?.data || err.message);
  }
}

// 🔹 Grok (Groq): Test API connection
async function getGrokInfo() {
  try {
    console.log("➡️ Checking Grok...");
    
    const res = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant", // ✅ latest supported model
        messages: [{ role: "user", content: "Hello" }],
      },
      {
        headers: {
          Authorization: `Bearer ${config.grokApiKey}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ Grok API Connected");
    console.log("Response:", res.data.choices[0].message.content);

  } catch (err) {
    console.error("❌ Grok error:", err.response?.data || err.message);
  }
}

// 🔹 Run both functions
(async () => {
  await getDeepgramInfo();
  await getGrokInfo();
  console.log("🎉 Script finished");
})();