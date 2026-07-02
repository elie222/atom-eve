import { defineSandbox, defaultBackend } from "eve/sandbox";

const ALLOW = [
  "github.com",
  "*.github.com",
  "objects.githubusercontent.com",
  "raw.githubusercontent.com",
  "api.github.com",
  "registry.npmjs.org",
  "registry.yarnpkg.com",
  "pypi.org",
  "files.pythonhosted.org",
  "ai-gateway.vercel.sh",
];

export default defineSandbox({
  backend: defaultBackend({
    vercel: { networkPolicy: { allow: ALLOW } },
    docker: { networkPolicy: "allow-all" },
  }),
  revalidationKey: () => "dep-guardian-gh-cli-v2",
  async bootstrap({ use }) {
    const sandbox = await use();
    await sandbox.run({ command: "bash setup-gh.sh dep-guardian" });
  },
});
