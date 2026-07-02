import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 10 * * 1",
  markdown:
    "Run the configured content research and open a drafts pull request if evidence-backed angles exist.",
});
