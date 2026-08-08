import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

import { faqs } from "../content";

export default defineTool({
  name: "search_faqs",
  title: "Search FAQs",
  description:
    "Search the public Mother Codes FAQ. Omit the query to list every question and answer.",
  inputSchema: {
    query: z
      .string()
      .trim()
      .optional()
      .describe("Optional keyword to filter questions and answers."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query }) => {
    const q = query?.toLowerCase();
    const results = q
      ? faqs.filter(
          (f) =>
            f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q),
        )
      : faqs;
    return {
      content: [{ type: "text", text: JSON.stringify(results, null, 2) }],
      structuredContent: { results },
    };
  },
});
