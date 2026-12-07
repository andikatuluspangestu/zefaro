"use strict";
// Download the Zefaro installer from its GitHub release, check it against the
// SHA-256 pinned in pin.json, and run it. No dependencies.

const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { Readable } = require("node:stream");
const { pipeline } = require("node:stream/promises");

const REPO = "andikatuluspangestu/zefaro";

/** Read and check pin.json: the version this package installs and its installer's SHA-256. */
function readPin(file = path.join(__dirname, "..", "pin.json")) {
  const pin = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!/^\d+\.\d+\.\d+$/.test(pin.version || "")) throw new Error(`pin.json: bad version "${pin.version}"`);
  if (!/^[0-9a-f]{64}$/.test(pin.sha256 || "")) throw new Error("pin.json: sha256 must be 64 lowercase hex digits");
  return pin;
}

function installerName(version) {
  return `Zefaro_${version}_x64-setup.exe`;
}

function installerUrl(version) {
  return `https://github.com/${REPO}/releases/download/v${version}/${installerName(version)}`;
}

/** Why this PC can't run Zefaro, or null. */
function unsupported(platform = process.platform, arch = process.arch) {
  if (platform !== "win32") return "Zefaro is for Windows 10 and 11 only.";
  if (arch !== "x64") return "Zefaro needs a 64-bit (x64) Windows.";
  return null;
}

function parseArgs(argv) {
  const out = { silent: false, dryRun: false, help: false, version: false, unknown: [] };
  for (const a of argv) {
    if (a === "--silent" || a === "-s") out.silent = true;
    else if (a === "--dry-run") out.dryRun = true;
    else if (a === "--help" || a === "-h") out.help = true;
    else if (a === "--version" || a === "-v") out.version = true;
    else out.unknown.push(a);
  }
  return out;
}

async function sha256File(file) {
  const hash = crypto.createHash("sha256");
  await pipeline(fs.createReadStream(file), hash);
  return hash.digest("hex");
}

async function download(url, dest) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok || !res.body) throw new Error(`Download failed: ${res.status} ${res.statusText} (${url})`);
  await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(dest));
}

function runInstaller(file, silent) {
  return new Promise((resolve, reject) => {
    // /S is the NSIS silent switch; without it the usual setup window opens.
    const child = spawn(file, silent ? ["/S"] : [], { stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", (code) => resolve(code ?? 1));
  });
}

const HELP = `zefaro - install Zefaro, the local PHP and Laravel environment for Windows

Usage: npx zefaro [options]

  -s, --silent    Install without the setup window
      --dry-run   Download and verify the installer, but don't run it
  -v, --version   Print the Zefaro version this package installs
  -h, --help      Show this help

The installer comes from https://github.com/${REPO}/releases and is checked
against a SHA-256 that is part of this package before it runs.`;

async function main(argv, log = console) {
  const args = parseArgs(argv);
  if (args.help) {
    log.log(HELP);
    return 0;
  }
  const pin = readPin();
  if (args.version) {
    log.log(pin.version);
    return 0;
  }
  if (args.unknown.length) {
    log.error(`Unknown option: ${args.unknown.join(" ")}\n\n${HELP}`);
    return 2;
  }
  const why = unsupported();
  if (why) {
    log.error(why);
    return 1;
  }

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zefaro-"));
  const file = path.join(dir, installerName(pin.version));
  try {
    const url = installerUrl(pin.version);
    log.log(`Downloading Zefaro ${pin.version} from ${url}`);
    await download(url, file);
    const actual = await sha256File(file);
    if (actual !== pin.sha256) {
      log.error(`The download does not match the expected SHA-256, so it was not run.\n  expected ${pin.sha256}\n  got      ${actual}`);
      return 1;
    }
    log.log("SHA-256 matches.");
    if (args.dryRun) {
      log.log("Dry run: not running the installer.");
      return 0;
    }
    log.log(args.silent ? "Installing..." : "Starting the installer...");
    const code = await runInstaller(file, args.silent);
    if (code !== 0) log.error(`The installer exited with code ${code}.`);
    return code;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

module.exports = { REPO, readPin, installerName, installerUrl, unsupported, parseArgs, sha256File, main };
