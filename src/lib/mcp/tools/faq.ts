import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { FAQ } from "@/data/mock";

export default defineTool({
  name: "search_faq",
  title: "Search FAQ",
  description:
    "Search the Nashik Mahakumbh citizen FAQ (dates, entry, parking, lost & found, accessibility, KumbhDoot AI). Returns matching Q&A pairs; omit the query to list every FAQ entry.",
  inputSchema: {
    query: z.string().trim().min(1).optional().describe("Case-insensitive substring match against question and answer."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query }) => {
    const q = query?.toLowerCase();
    const results = q
      ? FAQ.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q))
      : FAQ;
    return {
      content: [{ type: "text", text: JSON.stringify(results, null, 2) }],
      structuredContent: { faq: results },
    };
  },
});
