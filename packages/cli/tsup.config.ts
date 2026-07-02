import { defineConfig } from "tsup";

// Bundle the CLI into a single self-contained ESM file so the published npm
// package has zero runtime dependencies — the internal @atom-eve/* workspace
// packages are inlined rather than shipped as separate published packages.
export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "node18",
  platform: "node",
  noExternal: [/^@atom-eve\//],
  // The bundled `yaml` package resolves Node builtins through dynamic require,
  // which esbuild's ESM output only supports when a real `require` exists.
  // esbuild keeps the source shebang above the banner.
  banner: {
    js: 'import { createRequire as __createRequire } from "node:module"; const require = __createRequire(import.meta.url);',
  },
  clean: true,
  dts: false,
});
