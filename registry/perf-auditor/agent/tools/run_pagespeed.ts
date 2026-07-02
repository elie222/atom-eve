import { defineTool } from "eve/tools";
import { runPagespeed, type Strategy } from "../lib/pagespeed.js";

export default defineTool({
  description:
    "Measure a URL with Google PageSpeed Insights: Lighthouse lab metrics (performance score, FCP, LCP, TBT, CLS, speed index, server response time, page weight), CrUX real-user field data (LCP, INP, CLS percentiles and categories), and the top savings opportunities. Primary measurement source for budget and regression checks.",
  inputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["url", "strategy"],
    properties: {
      url: {
        type: "string",
        description: "The full URL to measure, e.g. https://example.com/pricing.",
      },
      strategy: {
        type: "string",
        enum: ["mobile", "desktop"],
        description: "The device profile to emulate.",
      },
    },
  },
  async execute(input: unknown) {
    const { url, strategy } = input as { url: string; strategy: Strategy };
    return runPagespeed(url, strategy);
  },
});
