import { useState } from "react";

export default function useAI(model = "gemini-2.5-flash") {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(""); // This state still holds the last successful result

  const callAI = async (prompt, imageData = null) => {
    setLoading(true);
    setError("");
    // We don't clear data here, so previous results can persist if needed
    
    try {
      const key = import.meta.env.VITE_GOOGLE_AI_KEY;
      if (!key) {
        throw new Error("VITE_GOOGLE_AI_KEY is not set in your .env file.");
      }
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

      const parts = [{ text: prompt }];
      if (imageData && imageData.data) {
        parts.push({
          inline_data: {
            mime_type: imageData.mime_type || "image/jpeg",
            data: imageData.data,
          },
        });
      }

      const payload = { contents: [{ parts }] };

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.text();
        throw new Error(`API error (${res.status}): ${body}`);
      }

      const json = await res.json();
      const responseText = json.candidates?.[0]?.content?.parts?.[0]?.text || "";
      
      // Clean the response text to remove markdown code blocks
      const cleanedText = responseText.replace(/```json/g, '').replace(/```html/g, '').replace(/```/g, '').trim();
      
      // Set the state for components that need it reactively
      setData(cleanedText);

      // **CRUCIAL CHANGE**: Return the cleaned text directly
      return cleanedText;

    } catch (err) {
      setError(err.message);
      console.error("AI Hook Error:", err);
      // **CRUCIAL CHANGE**: Return null on error
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, data, callAI };
}