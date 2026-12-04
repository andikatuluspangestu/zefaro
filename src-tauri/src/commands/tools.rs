//! Composer, the Laravel installer, and PATH registration.

use super::blocking;
use crate::config;
use crate::engine::{laravel_cli, paths, php, tools};
use crate::error::{AppError, AppResult};
use crate::model::ToolsStatus;
use crate::state::AppState;
use serde::Serialize;
use tauri::State;

fn active_php(state: &AppState) -> String {
    state.config.lock().unwrap().default_php.clone()
}

fn uses_cli(state: &AppState) -> bool {
    state.config.lock().unwrap().laravel_cli
}

/// Both tools write to Zefaro's COMPOSER_HOME, so only one install runs at a time.
fn begin(state: &AppState) -> AppResult<()> {
    let mut busy = state.tool_busy.lock().unwrap();
    if *busy {
        return Err(AppError::msg(crate::tr!(
            "Another tool install is still running.",
            "Instalasi alat lain masih berjalan."
        )));
    }
    *busy = true;
    Ok(())
}

fn end(state: &AppState) {
    *state.tool_busy.lock().unwrap() = false;
}

/// The active PHP line, when installed. Nothing to run, so Home can show it at once.
#[tauri::command]
pub fn tools_active_php(state: State<AppState>) -> Option<String> {
    tools::active_php_line(&active_php(&state))
}

/// Is Zefaro's bin folder on the user PATH? Asks PowerShell, so it's kept apart
/// from the quick facts above.
#[tauri::command]
pub async fn tools_bin_on_path() -> AppResult<bool> {
    blocking(|| Ok(tools::bin_on_path())).await
}

#[tauri::command]
pub async fn tools_status(state: State<'_, AppState>) -> AppResult<ToolsStatus> {
    let active = active_php(&state);
    blocking(move || Ok(tools::status(&active))).await
}

#[tauri::command]
pub async fn tools_install_composer(state: State<'_, AppState>) -> AppResult<()> {
    begin(&state)?;
    let result = blocking(tools::install_composer).await;
    end(&state);
    result?;
    php::write_shims(&active_php(&state), uses_cli(&state))
}

#[tauri::command]
pub async fn tools_install_laravel(state: State<'_, AppState>) -> AppResult<()> {
    let active = active_php(&state);
    if !php::is_installed(&active) {
        return Err(AppError::msg(crate::tr!(
            "Install and activate a PHP version first.",
            "Instal dan aktifkan satu versi PHP terlebih dahulu."
        )));
    }
    begin(&state)?;
    let php_exe = paths::php_dir(&active).join("php.exe");
    let result = blocking(move || tools::install_laravel(&php_exe)).await;
    end(&state);
    result?;
    php::write_shims(&active, uses_cli(&state))
}

/// BETA: the Laravel CLI (Laravel for Rust) and what it needs.
#[derive(Serialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct LaravelCliStatus {
    /// `laravel` in Zefaro's bin folder is the CLI.
    pub enabled: bool,
    /// The CLI's version when installed.
    pub installed: Option<String>,
    /// The release Zefaro downloads, its size in MB and where it comes from.
    pub download_version: String,
    pub download_mb: u32,
    pub source: String,
    /// The Rust toolchain's version when `rustc` is found.
    pub rust: Option<String>,
    /// That Rust is 1.99 or later, which Laravel for Rust needs.
    pub rust_ok: bool,
}

#[tauri::command]
pub async fn laravel_cli_status(state: State<'_, AppState>) -> AppResult<LaravelCliStatus> {
    let enabled = uses_cli(&state);
    blocking(move || {
        let rust = laravel_cli::rust_version();
        Ok(LaravelCliStatus {
            enabled,
            installed: laravel_cli::version(),
            download_version: laravel_cli::VERSION.to_owned(),
            download_mb: laravel_cli::DOWNLOAD_MB,
            source: laravel_cli::SOURCE.to_owned(),
            rust_ok: rust.as_deref().is_some_and(laravel_cli::rust_is_new_enough),
            rust,
        })
    })
    .await
}

/// Download the Laravel CLI release into Zefaro's folder. Only on the user's click.
#[tauri::command]
pub async fn laravel_cli_install(state: State<'_, AppState>) -> AppResult<String> {
    begin(&state)?;
    let result = blocking(|| laravel_cli::install(&paths::downloads_dir())).await;
    end(&state);
    let version = result?;
    if uses_cli(&state) {
        php::write_shims(&active_php(&state), true)?;
    }
    Ok(version)
}

/// Switch Zefaro's `laravel` between the Composer installer and the Laravel CLI.
#[tauri::command]
pub async fn set_laravel_cli(state: State<'_, AppState>, on: bool) -> AppResult<()> {
    if on && laravel_cli::exe().is_none() {
        return Err(AppError::msg(crate::tr!(
            "Install the Laravel CLI first.",
            "Pasang Laravel CLI terlebih dahulu."
        )));
    }
    let snapshot = {
        let mut cfg = state.config.lock().unwrap();
        cfg.laravel_cli = on;
        cfg.clone()
    };
    config::save(&snapshot)?;
    php::write_shims(&snapshot.default_php, on)
}

#[tauri::command]
pub async fn path_add_bin() -> AppResult<()> {
    blocking(tools::add_bin_to_path).await
}
