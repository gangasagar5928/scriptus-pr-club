mod routes;
mod ssg;
mod templates;

use clap::{Parser, Subcommand};
use std::path::PathBuf;

#[derive(Parser)]
#[command(
    name = "scriptus-app",
    about = "Scriptus PR Club Rust Server & SSG Exporter"
)]
struct Cli {
    /// Repository root directory containing src/data/db.json and public/
    #[arg(long, default_value = ".")]
    root: PathBuf,

    #[command(subcommand)]
    command: Option<Command>,
}

#[derive(Subcommand)]
enum Command {
    /// Run the local HTTP server (public showcase + admin portal + /api/*)
    Serve {
        #[arg(long, env = "PORT", default_value_t = 3005)]
        port: u16,
    },
    /// Generate static public website export directory (for Cloudflare Workers Static Assets)
    Export {
        #[arg(long, default_value = "rust/out")]
        out: PathBuf,
    },
}

#[tokio::main]
async fn main() {
    let cli = Cli::parse();
    let root = cli.root.canonicalize().unwrap_or(cli.root);

    match cli.command.unwrap_or(Command::Serve { port: 3005 }) {
        Command::Serve { port } => {
            let app = routes::build_router(root);
            let addr = format!("127.0.0.1:{port}");
            let listener = match tokio::net::TcpListener::bind(&addr).await {
                Ok(l) => l,
                Err(err) => {
                    eprintln!("Failed to bind {addr}: {err}");
                    std::process::exit(1);
                }
            };
            println!("Scriptus Rust server listening on http://{addr}");
            if let Err(err) = axum::serve(listener, app).await {
                eprintln!("Server error: {err}");
                std::process::exit(1);
            }
        }
        Command::Export { out } => {
            let out_abs = if out.is_absolute() {
                out
            } else {
                root.join(out)
            };
            match ssg::export_static_site(&root, &out_abs) {
                Ok(()) => println!("Static site exported to {}", out_abs.display()),
                Err(err) => {
                    eprintln!("Static export failed: {err}");
                    std::process::exit(1);
                }
            }
        }
    }
}
