import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 9 * * 1",
  markdown:
    "Run the configured performance check and file issues for verified budget violations or regressions.",
});
