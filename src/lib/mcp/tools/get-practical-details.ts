import { defineTool } from "@lovable.dev/mcp-js";

import { practical } from "../content";

export default defineTool({
  name: "get_practical_details",
  title: "Get practical details",
  description:
    "Get the public practical details of Mother Codes: number of sessions, session length, timeline, pricing, and who the offering is for.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(practical, null, 2) }],
    structuredContent: practical,
  }),
});
