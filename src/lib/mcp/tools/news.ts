import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { NEWS } from "@/data/mock";

export default defineTool({
  name: "get_news",
  title: "Get news updates",
  description:
    "Recent public news and press updates about the Nashik Mahakumbh (coverage, infrastructure, culture, sustainability).",
  inputSchema: {
    limit: z.number().int().min(1).max(50).optional().describe("Maximum number of items to return."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ limit }) => {
    const items = limit ? NEWS.slice(0, limit) : NEWS;
    return {
      content: [{ type: "text", text: JSON.stringify(items, null, 2) }],
      structuredContent: { news: items },
    };
  },
});
