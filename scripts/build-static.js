const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const appPath = path.join(__dirname, "..", "src", "app");
const tempPath = path.join(__dirname, "..", "src", "temp_export_backup");

// Exclude internal auth/admin/api routes from static public export
const internalRoutes = ["api", "login", "admin"];
const movedDirs = [];

let buildError = null;

try {
  if (!fs.existsSync(tempPath)) {
    fs.mkdirSync(tempPath, { recursive: true });
  }

  for (const dirName of internalRoutes) {
    const src = path.join(appPath, dirName);
    const dest = path.join(tempPath, dirName);
    if (fs.existsSync(src)) {
      fs.renameSync(src, dest);
      movedDirs.push({ src, dest });
    }
  }

  console.log("Compiling clean static export to out/...");
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, NEXT_EXPORT: "true" },
  });
} catch (err) {
  buildError = err;
  console.error("Static build failed:", err);
} finally {
  for (const item of movedDirs) {
    if (fs.existsSync(item.dest)) {
      fs.renameSync(item.dest, item.src);
    }
  }
  if (fs.existsSync(tempPath) && fs.readdirSync(tempPath).length === 0) {
    fs.rmdirSync(tempPath);
  }
  if (buildError) {
    process.exit(1);
  }
}
