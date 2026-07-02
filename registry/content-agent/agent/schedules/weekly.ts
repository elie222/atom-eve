import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 10 * * 1",
  markdown: "Run the configured weekly content research and planning workflow.",
});
