import { defineTool } from "@lovable.dev/mcp-js";

import { overview } from "../content";

export default defineTool({
  name: "get_overview",
  title: "Get Mother Codes overview",
  description:
    "Get the public overview of the Mother Codes offering: what it is, who it is by, how it is delivered, and how to get in touch.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(overview, null, 2) }],
    structuredContent: overview,
  }),
});
