# Packaging

Zefaro is installed from its GitHub release: the installer, or `npx zefaro`, which runs that installer. The
winget manifests below are kept from an early submission and are not updated each release.

## winget

`winget/manifests/z/Zefaro/Zefaro/<version>/` holds the manifests as submitted to
[microsoft/winget-pkgs](https://github.com/microsoft/winget-pkgs) under the same path.
The installer is the per-user NSIS setup (`Scope: user`, silent `/S`); `ProductCode: Zefaro`
is the uninstall key the installer writes.

For a new release, after the GitHub release is published:

```powershell
wingetcreate update Zefaro.Zefaro --version 1.2.0 `
  --urls https://github.com/andikatuluspangestu/zefaro/releases/download/v1.2.0/Zefaro_1.2.0_x64-setup.exe `
  --submit
```

Copy the generated manifests into `winget/manifests/` so this folder keeps the latest one,
and check them with `winget validate --manifest <folder>` first.

## npm

`npm/` is the `zefaro` package: `npx zefaro` downloads the installer from the GitHub release, checks it
against the SHA-256 in `pin.json`, and runs it. See `npm/README.md`. After a release, run
`npm run pin -- <version>` there, then `npm test` and `npm publish`.
