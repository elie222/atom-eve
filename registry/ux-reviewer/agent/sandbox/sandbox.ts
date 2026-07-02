import { defineSandbox, defaultBackend } from "eve/sandbox";

export default defineSandbox({
  backend: defaultBackend({
    vercel: { networkPolicy: "allow-all" },
    docker: { networkPolicy: "allow-all" },
  }),
  revalidationKey: () => "ux-reviewer-agent-browser-gh-v3",
  async bootstrap({ use }) {
    const sandbox = await use();
    await sandbox.run({ command: "AGENT_BROWSER_ASSETS_DIR=reports/ux-reviewer/assets bash setup-agent-browser.sh" });
    await sandbox.run({ command: "bash setup-gh.sh ux-reviewer" });
  },
  async onSession({ use }) {
    const sandbox = await use();
    await sandbox.run({ command: "AGENT_BROWSER_ASSETS_DIR=reports/ux-reviewer/assets bash setup-agent-browser.sh" });
  },
});
