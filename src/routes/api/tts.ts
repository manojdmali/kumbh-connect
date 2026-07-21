import { createFileRoute } from "@tanstack/react-router";
import { getLovableApiKey } from "@/lib/ai-gateway.server";

export const Route = createFileRoute("/api/tts")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { text, lang } = (await request.json()) as { text: string; lang?: string };
        if (!text?.trim()) return new Response("no text", { status: 400 });

        const voice = "alloy";
        const instructions = lang === "mr"
          ? "Speak in warm, clear Marathi with a gentle, respectful tone."
          : lang === "hi"
          ? "Speak in warm, clear Hindi with a gentle, respectful tone."
          : "Speak in warm, clear English with a gentle, respectful tone.";

        const res = await fetch("https://ai.gateway.lovable.dev/v1/audio/speech", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${getLovableApiKey()}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "openai/gpt-4o-mini-tts",
            input: text.slice(0, 3000),
            voice,
            instructions,
            response_format: "mp3",
          }),
        });
        if (!res.ok) {
          const err = await res.text().catch(() => "");
          return new Response(`TTS failed: ${res.status} ${err}`, { status: 500 });
        }
        return new Response(res.body, {
          headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
        });
      },
    },
  },
});
