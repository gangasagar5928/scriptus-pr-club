const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const appPath = path.join(__dirname, "..", "src", "app");
const tempPath = path.join(__dirname, "..", "src", "temp_export_backup");

// Routes that contain sensitive/login forms or server APIs not meant for public static hosting
const internalRoutes = ["api", "login", "admin"];
const movedDirs = [];

console.log("Preparing clean public static export build for Firebase Hosting...");

let buildError = null;

try {
  if (!fs.existsSync(tempPath)) {
    fs.mkdirSync(tempPath, { recursive: true });
  }

  // Safely move internal routes out of static export to eliminate phishing/credential triggers
  for (const dirName of internalRoutes) {
    const src = path.join(appPath, dirName);
    const dest = path.join(tempPath, dirName);
    if (fs.existsSync(src)) {
      fs.renameSync(src, dest);
      movedDirs.push({ src, dest });
    }
  }

  console.log("Compiling Next.js static pages (public showcase only)...");
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, NEXT_EXPORT: "true" },
  });

  console.log("Deploying to Firebase Hosting (scriptus-pr-live)...");
  execSync("firebase deploy --only hosting --project scriptus-pr-live", {
    stdio: "inherit",
  });

  console.log("Deployment complete! Live at https://scriptus-pr-live.web.app");
} catch (err) {
  buildError = err;
  console.error("Build failed:", err);
} finally {
  // Always restore directories back for local development
  for (const item of movedDirs) {
    if (fs.existsSync(item.dest)) {
      fs.renameSync(item.dest, item.src);
    }
  }
  if (fs.existsSync(tempPath) && fs.readdirSync(tempPath).length === 0) {
    fs.rmdirSync(tempPath);
  }
  console.log("Restored internal handlers for local server.");
  if (buildError) {
    process.exit(1);
  }
}
