import { defineSandbox, defaultBackend } from "eve/sandbox";

export default defineSandbox({
  backend: defaultBackend({
    vercel: { networkPolicy: "allow-all" },
    docker: { networkPolicy: "allow-all" },
  }),
  revalidationKey: () => "a11y-auditor-agent-browser-gh-v3",
  async bootstrap({ use }) {
    const sandbox = await use();
    await sandbox.run({ command: "bash setup-agent-browser.sh axe-core@latest" });
    await sandbox.run({ command: "bash setup-gh.sh a11y-auditor" });
  },
  async onSession({ use }) {
    const sandbox = await use();
    await sandbox.run({ command: "bash setup-agent-browser.sh axe-core@latest" });
  },
});
