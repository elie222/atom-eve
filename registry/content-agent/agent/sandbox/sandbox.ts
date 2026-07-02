import { defineSandbox, defaultBackend } from "eve/sandbox";

export default defineSandbox({
  backend: defaultBackend({
    // last30days research reaches the open web (Reddit, X, YouTube, HN, ...),
    // so egress is not safely narrowable to an allow-list.
    vercel: { networkPolicy: "allow-all" },
    docker: { networkPolicy: "allow-all" },
  }),
  revalidationKey: () => "content-agent-gh-cli-v1",
  async bootstrap({ use }) {
    const sandbox = await use();
    await sandbox.run({ command: "bash setup-gh.sh content-agent" });
  },
});
