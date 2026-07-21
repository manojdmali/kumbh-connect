import { createFileRoute } from "@tanstack/react-router";
import { getLovableApiKey } from "@/lib/ai-gateway.server";

export const Route = createFileRoute("/api/transcribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const form = await request.formData();
        const file = form.get("audio");
        if (!(file instanceof Blob)) return new Response("no audio", { status: 400 });
        const lang = (form.get("lang") as string) || "en";
        const upstream = new FormData();
        upstream.append("model", "openai/gpt-4o-mini-transcribe");
        const ext = file.type.includes("mp4") ? "mp4" : file.type.includes("wav") ? "wav" : file.type.includes("mpeg") ? "mp3" : "webm";
        upstream.append("file", file, `voice.${ext}`);
        // Auto-detect works best; only pin language for mr/hi explicit
        if (lang === "hi") upstream.append("language", "hi");
        else if (lang === "mr") upstream.append("language", "mr");

        const res = await fetch("https://ai.gateway.lovable.dev/v1/audio/transcriptions", {
          method: "POST",
          headers: { Authorization: `Bearer ${getLovableApiKey()}` },
          body: upstream,
        });
        if (!res.ok) {
          const err = await res.text().catch(() => "");
          return new Response(JSON.stringify({ error: `Transcription failed: ${res.status} ${err}` }), { status: 500, headers: { "Content-Type": "application/json" } });
        }
        const data = await res.json();
        return Response.json({ text: data.text ?? "" });
      },
    },
  },
});
