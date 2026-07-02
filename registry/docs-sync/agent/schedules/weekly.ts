import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 11 * * 1",
  markdown: "Run the configured weekly docs sync.",
});
