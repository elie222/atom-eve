import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 9 * * 1",
  markdown: "Check the configured repository for unreleased merged work and update the draft release notes.",
});
