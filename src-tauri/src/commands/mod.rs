//! Tauri command handlers, grouped by feature area. Registered in `lib.rs`.

pub mod backup;
pub mod certs;
pub mod db;
pub mod dbserver;
pub mod dns;
pub mod doctor;
pub mod dumps;
pub mod laravel;
pub mod logs;
pub mod mail;
pub mod new_site;
pub mod nginx;
pub mod node;
pub mod notices;
pub mod php;
pub mod python;
pub mod project;
pub mod services;
pub mod sites;
pub mod snapshots;
pub mod system;
pub mod terminal;
pub mod tools;
pub mod tunnel;

use crate::error::{AppError, AppResult};

/// Run blocking work (network, disk, child processes) off the async runtime so
/// the UI stays responsive.
pub(crate) async fn blocking<T: Send + 'static>(
    f: impl FnOnce() -> AppResult<T> + Send + 'static,
) -> AppResult<T> {
    tauri::async_runtime::spawn_blocking(f)
        .await
        .map_err(|e| {
            AppError::msg(crate::tr!(
                format!("A background task failed: {e}"),
                format!("Tugas latar belakang gagal: {e}")
            ))
        })?
}
