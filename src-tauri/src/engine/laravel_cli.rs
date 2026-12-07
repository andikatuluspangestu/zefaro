//! BETA: the Laravel CLI, the `laravel` command that makes Laravel for Rust
//! apps (`laravel new app --rust`). It isn't the Composer package
//! `laravel/installer`; it's one binary, built by Laravel and published on
//! GitHub (laravel/cli-releases).
//!
//! Laravel's own install script (laravel.com/install.ps1) sits behind a
//! Cloudflare challenge that PowerShell can't pass, so Zefaro downloads the
//! release zip itself: pinned by URL and SHA-256 like its other downloads, into
//! its own folder, without touching PATH. A setting decides which of the two
//! `laravel` the one in Zefaro's bin folder runs.

use crate::engine::archive::{self, Archive};
use crate::engine::{paths, process};
use crate::error::AppResult;
use std::fs;
use std::path::{Path, PathBuf};

/// Turned off for users until Laravel for Rust sites are known to work end to end
/// (a Rust site answered 502). Everything stays in the code; this switch hides it.
pub const ENABLED: bool = false;

pub const VERSION: &str = "0.5.0";
pub const DOWNLOAD_MB: u32 = 1;
/// Where the release is published, for messages.
pub const SOURCE: &str = "github.com/laravel/cli-releases";
/// The port a Laravel for Rust app listens on, and the command that starts it
/// (in a Rust app `laravel dev` runs `npm run dev`).
pub const APP_PORT: u16 = 8000;
pub const DEV_COMMAND: &str = "laravel dev";

/// laravel-cli-x86_64-pc-windows-msvc.zip of v0.5.0: `laravel.exe`, LICENSE.md
/// and README.md at the top of the zip. The SHA-256 is the one GitHub shows
/// for the release asset, which matches the release's own `.sha256` file.
const ARCHIVE: Archive = Archive {
    name: "Laravel CLI 0.5.0",
    url: "https://github.com/laravel/cli-releases/releases/download/v0.5.0/laravel-cli-x86_64-pc-windows-msvc.zip",
    sha256: "8b0096fc8776b18f96f55bb28746e189623d470f4b8f176de991acd1d3242a51",
    inner: "",
};

/// Zefaro's own copy of the CLI.
pub fn dir() -> PathBuf {
    paths::apps_dir().join("laravel-cli")
}

/// Written next to the binary: which release Zefaro unpacked.
const MARKER: &str = "zefaro-version.txt";

/// The one the user's own install script put in `%USERPROFILE%\.laravel\bin`.
fn user_exe() -> Option<PathBuf> {
    let exe = dirs::home_dir()?.join(".laravel").join("bin").join("laravel.exe");
    exe.is_file().then_some(exe)
}

/// The binary to run: Zefaro's copy, else one the user installed themselves.
pub fn exe() -> Option<PathBuf> {
    let own = dir().join("laravel.exe");
    if own.is_file() {
        return Some(own);
    }
    user_exe()
}

/// The installed release: Zefaro's copy by its marker, "installed" for one the
/// user made themselves. None when there is no CLI.
pub fn version() -> Option<String> {
    if dir().join("laravel.exe").is_file() {
        let marked = fs::read_to_string(dir().join(MARKER)).ok();
        return Some(marked.map(|v| v.trim().to_owned()).filter(|v| !v.is_empty()).unwrap_or_else(|| "installed".into()));
    }
    user_exe().map(|_| "installed".to_owned())
}

/// Download the release, check it against its pinned SHA-256 and unpack it into
/// Zefaro's folder. Returns the version.
pub fn install(scratch: &Path) -> AppResult<String> {
    let dest = dir();
    archive::exclusive(&dest, || {
        fs::create_dir_all(scratch)?;
        ARCHIVE.install(&dest, scratch, false)?;
        fs::write(dest.join(MARKER), VERSION)?;
        Ok(())
    })?;
    Ok(VERSION.to_owned())
}

/// `rustc --version` → "1.100.0". Looks in Cargo's folder too, which a
/// program started before rustup ran doesn't have on its PATH yet.
pub fn rust_version() -> Option<String> {
    let cargo_bin = dirs::home_dir()?.join(".cargo").join("bin");
    let path = std::env::var_os("PATH").unwrap_or_default();
    let mut dirs = vec![cargo_bin];
    dirs.extend(std::env::split_paths(&path));
    let out = process::command("rustc").arg("--version").env("PATH", std::env::join_paths(dirs).ok()?).output().ok()?;
    parse_rust_version(&String::from_utf8_lossy(&out.stdout))
}

pub fn parse_rust_version(output: &str) -> Option<String> {
    let version = output.split_whitespace().nth(1)?;
    version.chars().next().is_some_and(|c| c.is_ascii_digit()).then(|| version.to_owned())
}

/// Laravel for Rust needs Rust 1.99 or later.
pub fn rust_is_new_enough(version: &str) -> bool {
    let mut parts = version.split('.').map(|p| p.parse::<u32>().unwrap_or(0));
    (parts.next().unwrap_or(0), parts.next().unwrap_or(0)) >= (1, 99)
}

/// The `laravel.bat` that forwards to the CLI.
pub fn shim(exe: &Path) -> String {
    format!("@echo off\r\nsetlocal\r\n\"{}\" %*\r\n", exe.display())
}

/// Point Zefaro's `laravel` at the CLI. Does nothing until the CLI is installed.
pub fn write_shim() -> AppResult<()> {
    let Some(exe) = exe() else { return Ok(()) };
    let bin = paths::bin_dir();
    fs::create_dir_all(&bin)?;
    fs::write(bin.join("laravel.bat"), shim(&exe))?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_pinned_release_matches_its_version() {
        assert!(ARCHIVE.url.contains(&format!("/v{VERSION}/")));
        assert!(ARCHIVE.name.contains(VERSION));
        assert!(ARCHIVE.url.ends_with("windows-msvc.zip") && ARCHIVE.url.contains("x86_64"));
        assert_eq!(ARCHIVE.sha256.len(), 64);
    }

    /// The pinned zip downloads, matches its SHA-256 and unpacks to laravel.exe
    /// (not run). ~1 MB from GitHub.
    #[test]
    #[ignore = "downloads ~1 MB from GitHub (run with --ignored)"]
    fn live_release_unpacks_laravel_exe() {
        let tmp = std::env::temp_dir().join(format!("zefaro-laravel-cli-{}", std::process::id()));
        let _ = fs::remove_dir_all(&tmp);
        let scratch = tmp.join("dl");
        fs::create_dir_all(&scratch).unwrap();
        let dest = tmp.join("laravel-cli");
        ARCHIVE.install(&dest, &scratch, false).expect("download, verify and unpack");
        let exe = dest.join("laravel.exe");
        assert!(exe.is_file(), "laravel.exe missing in {}", dest.display());
        assert!(fs::metadata(&exe).unwrap().len() > 1_000_000, "laravel.exe is too small");
        assert!(dest.join("README.md").is_file() && dest.join("LICENSE.md").is_file());
        assert!(!scratch.join("laravel-cli-x86_64-pc-windows-msvc.zip").exists(), "zip is deleted afterwards");
        let _ = fs::remove_dir_all(&tmp);
    }

    #[test]
    fn rust_needs_1_99() {
        assert_eq!(parse_rust_version("rustc 1.100.0 (0ef1bc386 2026-11-09)").as_deref(), Some("1.100.0"));
        assert_eq!(parse_rust_version("nonsense"), None);
        assert!(rust_is_new_enough("1.99.0") && rust_is_new_enough("1.100.0") && rust_is_new_enough("2.0.0"));
        assert!(!rust_is_new_enough("1.98.2"));
    }

    #[test]
    fn shim_forwards_every_argument() {
        let s = shim(Path::new(r"C:\Users\a\.config\zefaro\apps\laravel-cli\laravel.exe"));
        assert!(s.contains(r#"laravel-cli\laravel.exe" %*"#));
    }
}
