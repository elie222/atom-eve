import { defineSchedule } from "eve/schedules";

import slack from "../channels/slack.js";

export default defineSchedule({
  cron: "0 9 * * 1",
  async run({ receive, waitUntil, appAuth }) {
    const channelId = process.env.SLACK_COMPETITOR_ANALYSIS_CHANNEL_ID;
    if (!channelId) {
      throw new Error("SLACK_COMPETITOR_ANALYSIS_CHANNEL_ID is not set");
    }
    waitUntil(
      receive(slack, {
        message:
          "Check the configured competitor pages for material changes and alert the channel only if verified changes exist.",
        target: { channelId },
        auth: appAuth,
      }),
    );
  },
});
