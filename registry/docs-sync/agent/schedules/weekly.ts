import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 11 * * 1",
  markdown: "Check recently merged work in the configured repository and open a docs update pull request if verified docs drift exists.",
});
