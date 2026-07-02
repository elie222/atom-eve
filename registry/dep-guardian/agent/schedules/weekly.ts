import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 10 * * 1",
  markdown:
    "Triage the configured repository's dependency alerts and update PRs; open an upgrade PR for unaddressed critical fixes.",
});
