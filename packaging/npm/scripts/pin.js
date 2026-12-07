#!/usr/bin/env node
"use strict";
// Pin this package to a Zefaro release: downloads the release's installer,
// hashes it, and writes pin.json and the package version.
//
//   npm run pin -- 1.9.2
//
// If the GitHub release shows its own SHA-256 for the asset, the two must agree.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { REPO, installerName, installerUrl, sha256File } = require("../lib");

async function main() {
  const version = (process.argv[2] || "").replace(/^v/, "");
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    console.error("Usage: npm run pin -- <version>   (for example 1.9.2)");
    return 2;
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zefaro-pin-"));
  const file = path.join(dir, installerName(version));
  try {
    const res = await fetch(installerUrl(version), { redirect: "follow" });
    if (!res.ok) throw new Error(`Download failed: ${res.status} ${res.statusText}`);
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    const sha256 = await sha256File(file);

    const api = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/v${version}`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (api.ok) {
      const asset = (await api.json()).assets?.find((a) => a.name === installerName(version));
      const shown = asset?.digest?.replace(/^sha256:/, "");
      if (shown && shown !== sha256) throw new Error(`GitHub shows ${shown} for the asset but the download hashes to ${sha256}.`);
      console.log(shown ? "Matches the SHA-256 GitHub shows for the asset." : "GitHub shows no SHA-256 for the asset; hashed the download only.");
    }

    const root = path.join(__dirname, "..");
    fs.writeFileSync(path.join(root, "pin.json"), JSON.stringify({ version, sha256 }, null, 2) + "\n");
    const pkgFile = path.join(root, "package.json");
    const pkg = JSON.parse(fs.readFileSync(pkgFile, "utf8"));
    pkg.version = version;
    fs.writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + "\n");
    console.log(`Pinned ${version}: ${sha256}`);
    return 0;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().then(
  (c) => process.exit(c),
  (e) => {
    console.error(e.message);
    process.exit(1);
  },
);
