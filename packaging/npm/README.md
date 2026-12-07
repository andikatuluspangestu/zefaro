# zefaro

Installs [Zefaro](https://zefaro.pages.dev), a free local PHP and Laravel development
environment for Windows (an alternative to XAMPP and Laragon).

```powershell
npx zefaro
```

This package is only an installer. It downloads `Zefaro_<version>_x64-setup.exe` from the
project's [GitHub releases](https://github.com/andikatuluspangestu/zefaro/releases), checks it
against a SHA-256 that ships inside this package, and runs it. If the hash doesn't match, the
installer is deleted and nothing runs.

| Option | |
| --- | --- |
| `-s`, `--silent` | Install without the setup window |
| `--dry-run` | Download and verify, but don't run the installer |
| `-v`, `--version` | Print the Zefaro version this package installs |

Needs Node.js 18 or later and 64-bit Windows 10 or 11. The package version is the Zefaro
version it installs. Zefaro updates itself after that; `npx zefaro` is only for the first
install.

## Releasing a new version

After the GitHub release is published:

```powershell
cd packaging\npm
npm run pin -- 1.9.2     # downloads the installer, writes pin.json and the package version
npm test
npm publish
```
