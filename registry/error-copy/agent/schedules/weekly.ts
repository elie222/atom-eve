import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 9 * * 1",
  markdown:
    "Check the configured app's error and empty states and open a copy fix pull request for verified poor copy.",
});
