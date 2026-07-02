import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 9 * * 1",
  markdown: "Check the configured pages' conversion data and file issues for verified drop-offs with experiment hypotheses.",
});
