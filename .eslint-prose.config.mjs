// Copyright 2026 BitWise Media Group Ltd
// SPDX-License-Identifier: MIT
//
// Repo-local prose lint config: extends the toolchain house rules
// (.mise/.eslint-prose.config.mjs) rather than copying them, so house rule
// changes still flow in; prose.sh prefers this file over the house one.
// Only the deltas below are repo-specific.
import house from "./.mise/.eslint-prose.config.mjs";

export default [
  ...house,
  // The README opens with a GitHub [!TIP] alert.
  {
    files: ["README.md"],
    rules: {
      "markdown/no-missing-label-refs": ["error", { allowLabels: ["!TIP"] }],
    },
  },
  // Docs-site pages wrap tables in <div markdown> for Material styling.
  {
    files: ["docs/**/*.md"],
    rules: {
      "markdown/no-html": ["error", { allowed: ["div"] }],
    },
  },
];
