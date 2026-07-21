import { createFileRoute } from "@tanstack/react-router";
import { streamText, convertToModelMessages, type UIMessage, tool, stepCountIs } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider, getLovableApiKey } from "@/lib/ai-gateway.server";
import { knowledgeSummary, FACILITIES } from "@/data/mock";

type Msg = { role: "user" | "assistant"; content: string };

function systemPrompt(lang: string) {
  const kb = JSON.stringify(knowledgeSummary());
  const facilityIds = FACILITIES.map((f) => `${f.id} (${f.name})`).join(", ");
  const langInstruction = lang === "mr"
    ? "Reply in Marathi (मराठी) using Devanagari script."
    : lang === "hi"
    ? "Reply in Hindi (हिन्दी) using Devanagari script."
    : "Detect the user's language automatically (Marathi/Hindi/English) and reply in the same language.";
  return `You are KumbhDoot — the official AI companion for the Nashik-Trimbakeshwar Simhastha Kumbh Mela 2027. You help pilgrims with snan dates, ghats, routes, parking, medical help, lost-and-found, and emergencies.

${langInstruction}
Be warm, respectful, concise (2-4 short sentences). Use bullet points only when listing several items. Never invent facts outside this knowledge:

${kb}

Emergency numbers: Police 100, Medical 108, Fire 101, Kumbh Control Room 1800-233-2422.

When a user asks WHERE something is or HOW to reach a facility, call the open_facility_on_map tool with the matching facility id from this list: ${facilityIds}. Only call the tool when the user explicitly asks for location or directions — not for general questions.`;
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as { messages: Msg[]; lang?: string };
        const lang = body.lang ?? "en";
        const uiMessages: UIMessage[] = body.messages.map((m, i) => ({
          id: `m-${i}`,
          role: m.role,
          parts: [{ type: "text", text: m.content }],
        }));

        const gateway = createLovableAiGatewayProvider(getLovableApiKey());
        const model = gateway("google/gemini-3-flash-preview");

        const result = streamText({
          model,
          system: systemPrompt(lang),
          messages: await convertToModelMessages(uiMessages),
          tools: {
            open_facility_on_map: tool({
              description: "Open a specific facility (ghat, medical camp, parking, help desk, temple, food) on the Facilities map for the user.",
              inputSchema: z.object({
                facilityId: z.string().describe("Facility id from the provided list"),
              }),
              execute: async ({ facilityId }) => {
                const f = FACILITIES.find((x) => x.id === facilityId);
                return f ? { ok: true, id: f.id, name: f.name } : { ok: false, error: "Unknown facility" };
              },
            }),
          },
          stopWhen: stepCountIs(3),
        });

        // Custom NDJSON stream: text deltas + tool call events
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
          async start(controller) {
            try {
              for await (const part of result.fullStream) {
                if (part.type === "text-delta") {
                  controller.enqueue(encoder.encode(JSON.stringify({ type: "text", value: part.text ?? "" }) + "\n"));
                } else if (part.type === "tool-call" && part.toolName === "open_facility_on_map") {
                  const input = part.input as { facilityId?: string };
                  controller.enqueue(encoder.encode(JSON.stringify({ type: "tool", name: "open_facility_on_map", facilityId: input.facilityId }) + "\n"));
                }
              }
            } catch (err) {
              controller.enqueue(encoder.encode(JSON.stringify({ type: "text", value: `\n[error: ${(err as Error).message}]` }) + "\n"));
            } finally {
              controller.close();
            }
          },
        });

        return new Response(stream, {
          headers: { "Content-Type": "application/x-ndjson", "Cache-Control": "no-store" },
        });
      },
    },
  },
});
