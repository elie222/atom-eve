import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 10 * * 1",
  markdown: "Run the weekly dependency triage for this project's target repository.",
});
