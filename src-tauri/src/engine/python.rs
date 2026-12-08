//! Python: the "install only" builds of python-build-standalone (Astral), one
//! folder per minor line under `bin\python\<line>`, and the active line exposed
//! on the command line through `bin\python.bat`, `python3.bat`, `pip.bat` and
//! `pip3.bat`. They are CPython with its standard library, pip and venv, and
//! need no installer, no registry entry and no administrator rights.
//!
//! The release is pinned in this file, with the SHA-256 that the release
//! publishes for each build in its SHA256SUMS file, so installing needs no
//! GitHub API call (those are rate limited to 60 an hour per address).

use crate::engine::{net, paths, process};
use crate::error::{AppError, AppResult};
use crate::model::InstallProgress;
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};

pub const SERVICE_ID: &str = "python";
/// The python-build-standalone release these builds come from.
const TAG: &str = "20261201";
const DOWNLOAD: &str = "https://github.com/astral-sh/python-build-standalone/releases/download";
/// (line, exact version, SHA-256 of its install_only build for Windows x64).
const BUILDS: &[(&str, &str, &str)] = &[
    ("3.15", "3.15.2", "15514be1c882f7a00956f34343ff18a5ba02410fb3c610deff24a504fbe94be6"),
    ("3.14", "3.14.10", "f47ace812a8d49a9a81e833e1b53c7115bc64d9202c71ac8a72fb20e49a68517"),
    ("3.13", "3.13.18", "f8d22ea1ca7274e0f48910911c0082b5b0562b1dd254d1aafa56887a2b4eee10"),
    ("3.12", "3.12.16", "67d952ecde2c1e0b8d1ccc2912944e44399a7b6d67e5d23184d63c8ae6e8f4fa"),
    ("3.11", "3.11.18", "d43c7fd5ee3382cc92cdc4f7de18d075f9d8354565a7d47b2ca8d83ae0750e0d"),
];
const VERSION_MARKER: &str = ".zefaro-version";
/// Command-line shims: each runs the active line's python.exe, with these arguments first.
/// pip runs as `python -m pip`, which always matches the python beside it.
const SHIMS: &[(&str, &str)] = &[("python.bat", ""), ("python3.bat", ""), ("pip.bat", "-m pip "), ("pip3.bat", "-m pip ")];

/// The build of one minor line.
#[derive(Clone, Debug, PartialEq)]
pub struct Release {
    /// e.g. "3.13".
    pub line: String,
    /// e.g. "3.13.18".
    pub version: String,
    pub file: String,
    pub url: String,
    pub sha256: String,
}

/// The pinned lines, newest first.
pub fn releases() -> Vec<Release> {
    BUILDS
        .iter()
        .map(|(line, version, sha256)| {
            let file = format!("cpython-{version}+{TAG}-x86_64-pc-windows-msvc-install_only.tar.gz");
            Release {
                line: (*line).to_owned(),
                version: (*version).to_owned(),
                url: format!("{DOWNLOAD}/{TAG}/{}", file.replace('+', "%2B")),
                file,
                sha256: (*sha256).to_owned(),
            }
        })
        .collect()
}

pub fn root() -> PathBuf {
    paths::bin_dir().join("python")
}

pub fn dir(line: &str) -> PathBuf {
    root().join(line)
}

pub fn is_installed(line: &str) -> bool {
    !line.is_empty() && dir(line).join("python.exe").is_file()
}

/// Installed lines: line → exact version.
pub fn installed() -> BTreeMap<String, String> {
    let mut out = BTreeMap::new();
    let Ok(entries) = fs::read_dir(root()) else {
        return out;
    };
    for entry in entries.flatten() {
        let name = entry.file_name().to_string_lossy().into_owned();
        if !name.starts_with(|c: char| c.is_ascii_digit()) || !entry.path().join("python.exe").is_file() {
            continue;
        }
        let version = fs::read_to_string(entry.path().join(VERSION_MARKER))
            .map(|s| s.trim().to_owned())
            .unwrap_or_else(|_| name.clone());
        out.insert(name, version);
    }
    out
}

/// Download, verify and unpack one line. Re-installing replaces it with the
/// newest build of that line.
pub fn install(release: &Release, progress: impl FnMut(InstallProgress)) -> AppResult<()> {
    install_into(&root(), &paths::downloads_dir(), release, progress)
}

/// `install`, into `root\<line>` with downloads in `scratch` (tests use temp folders).
pub fn install_into(
    root: &Path,
    scratch: &Path,
    release: &Release,
    mut progress: impl FnMut(InstallProgress),
) -> AppResult<()> {
    let mut report = |phase: &str, downloaded: u64, total: Option<u64>| {
        progress(InstallProgress { version: release.line.clone(), phase: phase.into(), downloaded, total })
    };

    report("download", 0, None);
    let file = &release.file;
    fs::create_dir_all(scratch)?;
    let archive = scratch.join(file);
    let hash = net::download(&release.url, &archive, |done, total| report("download", done, total))?;
    if hash != release.sha256 {
        let _ = fs::remove_file(&archive);
        return Err(AppError::msg(crate::tr!(
            format!("{file} failed its checksum check, so the download is damaged. Try again."),
            format!("{file} gagal dalam pemeriksaan checksum, jadi unduhannya rusak. Coba lagi.")
        )));
    }

    // Unpack beside the target and swap in only once complete.
    report("extract", 0, None);
    fs::create_dir_all(root)?;
    let target = root.join(&release.line);
    let staging = root.join(format!(".{}.staging", release.line));
    if staging.exists() {
        fs::remove_dir_all(&staging)?;
    }
    fs::create_dir_all(&staging)?;
    let unpacked = fs::File::open(&archive)
        .map_err(AppError::from)
        .and_then(|f| tar::Archive::new(flate2::read::GzDecoder::new(f)).unpack(&staging).map_err(AppError::from));
    if let Err(e) = unpacked {
        let _ = fs::remove_dir_all(&staging);
        return Err(e);
    }
    let inner = staging.join("python");
    if !inner.join("python.exe").is_file() {
        let _ = fs::remove_dir_all(&staging);
        return Err(AppError::msg(crate::tr!(
            "The downloaded archive doesn't contain python.exe.",
            "Arsip yang diunduh tidak berisi python.exe."
        )));
    }
    fs::write(inner.join(VERSION_MARKER), &release.version)?;
    if target.exists() {
        fs::remove_dir_all(&target).map_err(|e| {
            let line = &release.line;
            AppError::msg(crate::tr!(
                format!("Zefaro couldn't replace Python {line} ({e}). Close anything using it and try again."),
                format!("Zefaro tidak dapat mengganti Python {line} ({e}). Tutup semua yang memakainya, lalu coba lagi.")
            ))
        })?;
    }
    fs::rename(&inner, &target)?;
    let _ = fs::remove_dir_all(&staging);
    let _ = fs::remove_file(&archive);

    report("configure", 0, None);
    let out = process::command(target.join("python.exe")).arg("--version").output()?;
    if !out.status.success() {
        let tail = process::tail(&out);
        return Err(AppError::msg(crate::tr!(
            format!("Python failed to start: {tail}"),
            format!("Python gagal berjalan: {tail}")
        )));
    }
    report("done", 0, None);
    Ok(())
}

/// Delete one installed line.
pub fn uninstall(line: &str) -> AppResult<()> {
    if line.is_empty() || !line.chars().all(|c| c.is_ascii_digit() || c == '.') {
        return Err(AppError::msg(crate::tr!(
            format!("{line} isn't a Python version line."),
            format!("{line} bukan lini versi Python.")
        )));
    }
    let target = dir(line);
    if target.exists() {
        fs::remove_dir_all(&target).map_err(|e| {
            AppError::msg(crate::tr!(
                format!("Zefaro couldn't remove Python {line} ({e}). Close anything using it and try again."),
                format!("Zefaro tidak dapat menghapus Python {line} ({e}). Tutup semua yang memakainya, lalu coba lagi.")
            ))
        })?;
    }
    Ok(())
}

/// Point the `python`, `python3`, `pip` and `pip3` shims at the active line, or
/// remove them when there is none. The line's folder and its Scripts folder go
/// first on PATH inside the shim, so tools pip installs are found.
pub fn write_shims(active: Option<&str>) -> AppResult<()> {
    let bin = paths::bin_dir();
    let Some(line) = active.filter(|l| is_installed(l)) else {
        for (shim, _) in SHIMS {
            let _ = fs::remove_file(bin.join(shim));
        }
        return Ok(());
    };
    fs::create_dir_all(&bin)?;
    let python_dir = dir(line);
    for (shim, args) in SHIMS {
        fs::write(
            bin.join(shim),
            format!(
                "@echo off\r\nsetlocal\r\nset \"PATH={};{};%PATH%\"\r\n\"{}\" {args}%*\r\n",
                python_dir.display(),
                python_dir.join("Scripts").display(),
                python_dir.join("python.exe").display()
            ),
        )?;
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn minor_key(line: &str) -> u32 {
        let mut p = line.split('.').map(|x| x.parse::<u32>().unwrap_or(0));
        p.next().unwrap_or(0) * 1000 + p.next().unwrap_or(0)
    }

    #[test]
    fn pins_each_line_once_with_a_download_url_and_a_checksum() {
        let all = releases();
        let lines: Vec<&str> = all.iter().map(|r| r.line.as_str()).collect();
        assert_eq!(lines, ["3.15", "3.14", "3.13", "3.12", "3.11"], "newest first");
        for r in &all {
            assert!(r.version.starts_with(&r.line), "{r:?}");
            assert_eq!(r.sha256.len(), 64, "{r:?}");
            assert!(r.url.contains(&format!("cpython-{}%2B{TAG}-", r.version)) && r.url.ends_with("install_only.tar.gz"), "{}", r.url);
        }
        assert!(lines.windows(2).all(|w| minor_key(w[0]) > minor_key(w[1])));
    }

    #[test]
    fn lines_sort_by_number_not_text() {
        assert!(minor_key("3.9") < minor_key("3.13"));
    }

    /// Real download from GitHub into a temp folder (never Zefaro's own):
    /// verified, unpacked, and python and pip actually run.
    #[test]
    #[ignore = "network: downloads Python (~48 MB); run with --ignored"]
    fn live_install_from_python_build_standalone() {
        let all = releases();
        let newest = all.iter().find(|r| r.line == "3.13").expect("a line");
        let tmp = std::env::temp_dir().join(format!("zefaro-python-{}", std::process::id()));
        let _ = fs::remove_dir_all(&tmp);
        let mut phases = Vec::new();
        install_into(&tmp.join("python"), &tmp, newest, |p| phases.push(p.phase)).expect("install");
        assert_eq!(phases.last().map(String::as_str), Some("done"));
        let python_dir = tmp.join("python").join(&newest.line);
        let out = process::command(python_dir.join("python.exe")).arg("--version").output().unwrap();
        assert_eq!(String::from_utf8_lossy(&out.stdout).trim(), format!("Python {}", newest.version));
        let pip = process::command(python_dir.join("python.exe")).args(["-m", "pip", "--version"]).output().unwrap();
        assert!(pip.status.success(), "pip runs: {}", String::from_utf8_lossy(&pip.stderr));
        let modules = process::command(python_dir.join("python.exe")).args(["-c", "import venv, ssl, sqlite3"]).output().unwrap();
        assert!(modules.status.success(), "venv, ssl and sqlite3 import");
        let _ = fs::remove_dir_all(&tmp);
    }
}
