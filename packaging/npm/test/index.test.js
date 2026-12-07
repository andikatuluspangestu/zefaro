"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { readPin, installerName, installerUrl, unsupported, parseArgs, sha256File } = require("../lib");

test("pin.json is well formed and matches package.json", () => {
  const pin = readPin();
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "package.json"), "utf8"));
  assert.equal(pin.version, pkg.version);
});

test("readPin refuses a bad version or hash", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zefaro-test-"));
  const write = (o) => {
    const f = path.join(dir, "pin.json");
    fs.writeFileSync(f, JSON.stringify(o));
    return f;
  };
  assert.throws(() => readPin(write({ version: "1.9", sha256: "a".repeat(64) })));
  assert.throws(() => readPin(write({ version: "1.9.1", sha256: "ABC" })));
  assert.throws(() => readPin(write({ version: "1.9.1", sha256: "A".repeat(64) })));
  assert.equal(readPin(write({ version: "1.9.1", sha256: "a".repeat(64) })).version, "1.9.1");
  fs.rmSync(dir, { recursive: true, force: true });
});

test("the installer comes from the project's GitHub release", () => {
  assert.equal(installerName("1.9.1"), "Zefaro_1.9.1_x64-setup.exe");
  assert.equal(
    installerUrl("1.9.1"),
    "https://github.com/andikatuluspangestu/zefaro/releases/download/v1.9.1/Zefaro_1.9.1_x64-setup.exe",
  );
});

test("only 64-bit Windows is supported", () => {
  assert.equal(unsupported("win32", "x64"), null);
  assert.ok(unsupported("linux", "x64"));
  assert.ok(unsupported("darwin", "arm64"));
  assert.ok(unsupported("win32", "arm64"));
});

test("options", () => {
  assert.deepEqual(parseArgs(["-s", "--dry-run"]), { silent: true, dryRun: true, help: false, version: false, unknown: [] });
  assert.deepEqual(parseArgs(["--nope"]).unknown, ["--nope"]);
});

test("sha256File hashes a file", async () => {
  const f = path.join(os.tmpdir(), `zefaro-sha-${process.pid}.txt`);
  fs.writeFileSync(f, "abc");
  assert.equal(await sha256File(f), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  fs.rmSync(f);
});
