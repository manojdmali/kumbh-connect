import { defineMcp } from "@lovable.dev/mcp-js";
import snanCalendar from "./tools/snan-calendar";
import facilities from "./tools/facilities";
import alerts from "./tools/alerts";
import faq from "./tools/faq";
import emergency from "./tools/emergency";
import news from "./tools/news";

export default defineMcp({
  name: "nashik-mahakumbh-mcp",
  title: "Nashik Mahakumbh MCP",
  version: "0.1.0",
  instructions:
    "Public tools for the Nashik-Trimbakeshwar Simhastha Kumbh Mela 2027 citizen portal. Use these to answer pilgrim questions about Shahi Snan dates and muhurats, on-ground facilities (ghats, medical camps, parking, food, info desks, temples, lost & found), live advisories, emergency helpline numbers, FAQs, and news updates. All data is public.",
  tools: [snanCalendar, facilities, alerts, faq, emergency, news],
});
