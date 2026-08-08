import { defineMcp } from "@lovable.dev/mcp-js";

import getJourneyTool from "./tools/get-journey";
import getOverviewTool from "./tools/get-overview";
import getPracticalDetailsTool from "./tools/get-practical-details";
import searchFaqsTool from "./tools/search-faqs";

export default defineMcp({
  name: "mother-codes-website",
  title: "Mother Codes Website",
  version: "0.1.0",
  instructions:
    "Public information about Mother Codes, a guided songwriting offering for mothers by The Music Atelier. Use `get_overview` for what it is, `get_journey` for the four-step process, `get_practical_details` for sessions, timeline and pricing, and `search_faqs` for common questions.",
  tools: [getOverviewTool, getJourneyTool, getPracticalDetailsTool, searchFaqsTool],
});
