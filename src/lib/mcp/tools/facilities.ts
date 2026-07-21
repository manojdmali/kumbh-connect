import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { FACILITIES } from "@/data/mock";

const TYPES = ["ghat", "medical", "parking", "toilet", "food", "info", "temple", "lostfound"] as const;

export default defineTool({
  name: "find_facilities",
  title: "Find facilities",
  description:
    "Find Nashik Mahakumbh facilities on the ground: ghats, medical camps, parking, food (Anna Kshetra), info desks, temples, toilets, and lost-and-found booths. Optionally filter by type or a free-text query.",
  inputSchema: {
    type: z.enum(TYPES).optional().describe("Filter by facility type."),
    query: z.string().trim().min(1).optional().describe("Case-insensitive substring match on name (English or Marathi)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ type, query }) => {
    const q = query?.toLowerCase();
    const results = FACILITIES.filter((f) => {
      if (type && f.type !== type) return false;
      if (q && !f.name.toLowerCase().includes(q) && !f.nameMr.includes(query!)) return false;
      return true;
    });
    return {
      content: [{ type: "text", text: JSON.stringify(results, null, 2) }],
      structuredContent: { facilities: results },
    };
  },
});
