import { defineTool } from "@lovable.dev/mcp-js";
import { ALERTS } from "@/data/mock";

export default defineTool({
  name: "get_alerts",
  title: "Get live alerts",
  description:
    "Return current public safety, crowd, weather, and transport advisories for the Nashik Mahakumbh.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(ALERTS, null, 2) }],
    structuredContent: { alerts: ALERTS },
  }),
});
