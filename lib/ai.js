import Anthropic from "@anthropic-ai/sdk";

// The only module that talks to Claude.
let client;
const getClient = () => (client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, timeout: 50_000, maxRetries: 1 }));

/** Returns a ReadableStream of plain text chunks. onDone(fullText) runs when finished. */
export function streamText({ system, messages, maxTokens = 1500, onDone }) {
  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      let full = "";
      try {
        const stream = getClient().messages.stream({
          model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
          max_tokens: maxTokens,
          system,
          messages,
        });
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            full += event.delta.text;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        // A failed save must not break an answer the student already received.
        await Promise.resolve(onDone?.(full)).catch((e) => console.error("onDone failed:", e.message));
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });
}

/** One-shot completion. Returns the full text, or throws if the API fails or returns nothing. */
export async function completeText({ system, prompt, maxTokens = 2048 }) {
  const res = await getClient().messages.create({
    model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
    max_tokens: maxTokens,
    system,
    messages: [{ role: "user", content: prompt }],
  });
  const text = res.content.map((b) => (b.type === "text" ? b.text : "")).join("").trim();
  if (!text) throw new Error("empty AI response");
  return text;
}
