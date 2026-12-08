//! Python versions (list / install / activate / uninstall). The active line
//! is what the `python`, `python3`, `pip` and `pip3` shims in Zefaro's bin
//! folder run.

use super::blocking;
use crate::config;
use crate::engine::{paths, python, tools};
use crate::error::{AppError, AppResult};
use crate::model::{InstallProgress, PythonVersion, PythonVersionsResponse};
use crate::state::AppState;
use tauri::{AppHandle, Emitter, State};

/// The pinned lines. The list needs no network, so Zefaro is never "offline" here.
fn releases() -> (Vec<python::Release>, bool) {
    (python::releases(), false)
}

fn key(line: &str) -> (u32, u32) {
    let mut p = line.split('.').map(|x| x.parse::<u32>().unwrap_or(0));
    (p.next().unwrap_or(0), p.next().unwrap_or(0))
}

/// Offered lines plus anything installed that's no longer offered, newest first.
fn list(releases: &[python::Release], active: &str) -> Vec<PythonVersion> {
    let installed = python::installed();
    let mut lines: Vec<String> = releases.iter().map(|r| r.line.clone()).collect();
    for l in installed.keys() {
        if !lines.contains(l) {
            lines.push(l.clone());
        }
    }
    lines.sort_by_key(|l| std::cmp::Reverse(key(l)));
    lines
        .into_iter()
        .map(|line| {
            let release = releases.iter().find(|r| r.line == line);
            let installed = installed.get(&line).cloned();
            PythonVersion {
                update_available: matches!((&installed, release), (Some(i), Some(r)) if *i != r.version),
                latest: release.map(|r| r.version.clone()),
                is_active: installed.is_some() && line == active,
                installed,
                line,
            }
        })
        .collect()
}

#[tauri::command]
pub async fn python_versions(state: State<'_, AppState>) -> AppResult<PythonVersionsResponse> {
    let (releases, offline) = releases();
    let active = state.config.lock().unwrap().python_default.clone();
    let bin_on_path = blocking(|| Ok(tools::bin_on_path())).await?;
    Ok(PythonVersionsResponse {
        versions: list(&releases, &active),
        offline,
        bin_dir: paths::bin_dir().display().to_string(),
        bin_on_path,
    })
}

/// Rejects a second install/uninstall of the same line while one runs.
struct Busy<'a>(&'a AppState, String);
impl<'a> Busy<'a> {
    fn claim(state: &'a AppState, line: &str) -> AppResult<Self> {
        if !state.python_busy.lock().unwrap().insert(line.to_owned()) {
            return Err(AppError::msg(crate::tr!(
                format!("Zefaro is still working on Python {line}. Wait for it to finish."),
                format!("Zefaro masih memproses Python {line}. Tunggu sampai selesai.")
            )));
        }
        Ok(Self(state, line.to_owned()))
    }
}
impl Drop for Busy<'_> {
    fn drop(&mut self) {
        self.0.python_busy.lock().unwrap().remove(&self.1);
    }
}

/// Make `line` active (or, with None, keep the current one if it's still
/// installed, else pick the newest installed line) and rewrite the shims.
fn settle_active(state: &AppState, prefer: Option<&str>) -> AppResult<()> {
    let snapshot = {
        let mut cfg = state.config.lock().unwrap();
        let installed = python::installed();
        let next = match prefer {
            Some(l) if installed.contains_key(l) => l.to_owned(),
            _ if installed.contains_key(&cfg.python_default) => cfg.python_default.clone(),
            _ => installed.keys().max_by_key(|l| key(l)).cloned().unwrap_or_default(),
        };
        cfg.python_default = next;
        cfg.clone()
    };
    config::save(&snapshot)?;
    python::write_shims(Some(&snapshot.python_default).filter(|l| !l.is_empty()).map(String::as_str))
}

/// Install (or update) a line, streaming `python-install-progress` events. The
/// first installed line becomes active.
#[tauri::command]
pub async fn python_install(app: AppHandle, state: State<'_, AppState>, line: String) -> AppResult<()> {
    let (releases, _) = releases();
    let release = releases.into_iter().find(|r| r.line == line).ok_or_else(|| {
        AppError::msg(crate::tr!(
            format!("Python {line} isn't available to download."),
            format!("Python {line} tidak tersedia untuk diunduh.")
        ))
    })?;
    let _busy = Busy::claim(&state, &line)?;
    blocking(move || {
        python::install(&release, |p: InstallProgress| {
            let _ = app.emit("python-install-progress", p);
        })
    })
    .await?;
    settle_active(&state, None)
}

#[tauri::command]
pub fn python_activate(state: State<AppState>, line: String) -> AppResult<()> {
    if !python::is_installed(&line) {
        return Err(AppError::msg(crate::tr!(
            format!("Python {line} isn't installed."),
            format!("Python {line} belum terpasang.")
        )));
    }
    settle_active(&state, Some(&line))
}

/// Remove a line. Removing the active one makes the newest remaining line active.
#[tauri::command]
pub async fn python_uninstall(state: State<'_, AppState>, line: String) -> AppResult<()> {
    let _busy = Busy::claim(&state, &line)?;
    let l = line.clone();
    blocking(move || python::uninstall(&l)).await?;
    settle_active(&state, None)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn lists_offered_lines_newest_first() {
        let r = |line: &str, version: &str| python::Release {
            line: line.into(),
            version: version.into(),
            file: String::new(),
            url: String::new(),
            sha256: String::new(),
        };
        let versions = list(&[r("3.9", "3.9.20"), r("3.13", "3.13.18")], "3.13");
        let lines: Vec<&str> = versions.iter().map(|v| v.line.as_str()).collect();
        assert!(lines.starts_with(&["3.13", "3.9"]), "3.13 sorts above 3.9: {lines:?}");
        assert!(versions.iter().all(|v| v.is_active == (v.installed.is_some() && v.line == "3.13")));
    }
}
