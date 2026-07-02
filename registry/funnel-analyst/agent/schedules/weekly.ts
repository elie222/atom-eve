import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 9 * * 1",
  markdown: "Run the configured weekly funnel and retention analysis.",
});
