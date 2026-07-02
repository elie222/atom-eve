import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 8 * * *",
  markdown: "Run the configured daily PPC Assist triage.",
});
