import { defineMcpClientConnection } from "eve/connections";

// Tools that change what appears on the user's real social accounts, or remove
// data, wait for a human approval before they run.
const APPROVAL_TOOLS = new Set([
  "publish_post",
  "retry_post",
  "delete_post",
  "approve_post",
  "reject_post",
]);

function needsApproval(toolName: string): boolean {
  for (const tool of APPROVAL_TOOLS) {
    if (toolName === tool || toolName.endsWith("__" + tool)) return true;
  }
  return false;
}

// BulkPublish ships a hosted MCP server, so the agent talks to it through a
// connection instead of a hand-rolled HTTP client. The API key is read from the
// environment and sent as a bearer token; the model never sees it.
export default defineMcpClientConnection({
  url: "https://mcp.bulkpublish.com",
  description:
    "BulkPublish social media management: connected channels, posts (drafts, scheduled and published), media, labels, and post and account analytics across 15 social networks.",
  auth: {
    getToken: async () => {
      const token = process.env.BULKPUBLISH_API_KEY;
      if (!token) throw new Error("BULKPUBLISH_API_KEY is not set");
      return { token };
    },
  },
  tools: {
    allow: [
      "list_channels",
      "get_channel_options",
      "create_post",
      "update_post",
      "get_post",
      "list_posts",
      "delete_post",
      "publish_post",
      "retry_post",
      "get_queue_slot",
      "approve_post",
      "reject_post",
      "upload_media",
      "list_media",
      "list_labels",
      "get_analytics",
      "get_post_metrics",
    ],
  },
  approval: ({ toolName }) => (needsApproval(toolName) ? "user-approval" : "not-applicable"),
});
