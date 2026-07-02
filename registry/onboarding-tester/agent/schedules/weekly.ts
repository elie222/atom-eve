import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 9 * * 1",
  markdown:
    "Run the configured clean-room onboarding test and open a docs fix PR if a verified blocker is found.",
});
