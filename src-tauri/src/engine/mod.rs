//! Orchestration engine, the core of Zefaro.
//!
//! This is where Zefaro does its work: install PHP builds, run php-cgi FastCGI listeners and nginx
//! under a supervisor, resolve `*.<tld>`, and run a local certificate
//! authority for HTTPS. One-time system changes ask Windows first: the `.test`
//! DNS rule through a UAC prompt, trusting the CA through Windows' own
//! certificate confirmation dialog.

pub mod adminer;
pub mod applog;
pub mod apps;
pub mod archive;
pub mod backup;
pub mod backupsched;
pub mod cabundle;
pub mod certs;
pub mod dbio;
pub mod dns;
pub mod dumpfilter;
pub mod dumps;
pub mod errwatch;
pub mod framework;
pub mod import;
pub mod laravel;
pub mod laravel_cli;
pub mod memory;
pub mod locks;
pub mod logs;
pub mod mailpit;
pub mod mariadb;
pub mod meilisearch;
pub mod mysql;
pub mod net;
pub mod nginx;
pub mod node;
pub mod packages;
pub mod paths;
pub mod php;
pub mod phpmyadmin;
pub mod postgres;
pub mod process;
pub mod project;
pub mod progress;
pub mod redis;
pub mod requests;
pub mod inspector;
pub mod lan;
pub mod restricted;
pub mod rustfs;
pub mod siteini;
pub mod snapshots;
pub mod testrun;
pub mod shims;
pub mod starter;
pub mod startup;
pub mod supervisor;
pub mod terminal;
pub mod tools;
pub mod tunnel;
pub mod update;
