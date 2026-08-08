import { defineTool } from "@lovable.dev/mcp-js";

import { journey } from "../content";

export default defineTool({
  name: "get_journey",
  title: "Get the songwriting journey",
  description:
    "Get the four public steps of the Mother Codes songwriting journey, in order.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(journey, null, 2) }],
    structuredContent: { steps: journey },
  }),
});
