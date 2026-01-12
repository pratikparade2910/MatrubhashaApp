export async function extractMarksAi(imageUrl) {
  if (!imageUrl) {
    throw new Error("imageUrl is required");
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY not configured");
  }

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemma-3-4b-it:free",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "text",
                  text: `You are analyzing a cropped section of a student's report card or mark sheet. The user has specifically selected this area because it contains the marks/scores information.

Context:
- This is an educational document (report card, mark sheet, exam result, grade card)
- The image shows marks/scores obtained by a student
- Look for numerical values representing: marks obtained, maximum marks, totals
- Common formats: "45/50", "Total: 450/500", "Marks Obtained: 85", "Max Marks: 100"

Your task: Extract the total marks obtained and maximum marks, then calculate the percentage.

Return ONLY a valid JSON object (no markdown, no code blocks):

{
  "total_obtained": number,
  "total_max": number,
  "percentage": number
}

Rules:
- Carefully read all numbers in the image
- Identify which numbers represent marks obtained vs maximum marks
- If you see individual subject marks, sum them up for totals
- If total is already shown, use that directly
- Calculate percentage: (total_obtained / total_max * 100), rounded to 2 decimal places
- Return ONLY the JSON object, nothing else`,
                
              },
              {
                type: "image_url",
                image_url: {
                  url: imageUrl,
                },
              },
            ],
          },
        ],
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error("OpenRouter error: " + error);
  }

  const data = await response.json();
  let content = data.choices?.[0]?.message?.content;

  if (!content) return null;

  content = content.replace(/```json|```/g, "").trim();

  return JSON.parse(content);
}
