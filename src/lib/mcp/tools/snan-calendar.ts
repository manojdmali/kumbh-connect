import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { SNAN_DATES } from "@/data/mock";

export default defineTool({
  name: "get_snan_calendar",
  title: "Get Snan Calendar",
  description:
    "List the Shahi Snan and other holy bathing dates for the Nashik-Trimbakeshwar Simhastha Kumbh Mela 2027, including muhurat windows and expected crowd levels.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(SNAN_DATES, null, 2) }],
    structuredContent: { dates: SNAN_DATES },
  }),
});
