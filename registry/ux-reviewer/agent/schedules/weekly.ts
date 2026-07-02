import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 9 * * 1",
  markdown:
    "Walk the configured user task and file issues for verified UX regressions or new friction.",
});
