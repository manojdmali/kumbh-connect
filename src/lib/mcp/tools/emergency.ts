import { defineTool } from "@lovable.dev/mcp-js";

const CONTACTS = {
  police: "100",
  medical_ambulance: "108",
  fire: "101",
  kumbh_control_room: "1800-233-2422",
  sanitation: "1800-11-33",
  transport_rto: "1073",
};

export default defineTool({
  name: "get_emergency_contacts",
  title: "Emergency contacts",
  description:
    "Public emergency and helpline numbers for the Nashik Mahakumbh (police, ambulance, fire, Kumbh control room, sanitation, transport).",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(CONTACTS, null, 2) }],
    structuredContent: { contacts: CONTACTS },
  }),
});
