#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = dirname(__dirname);

const templatePath = join(projectRoot, "teams", "manifest.template.json");
const assetsDir = join(projectRoot, "teams", "assets");
const outputDir = join(projectRoot, "dist", "teams-manifest");

const ensureHttps = (value) => {
  if (!value) {
    return "https://localhost:3000";
  }
  if (!/^https?:\/\//i.test(value)) {
    return `https://${value}`;
  }
  return value;
};

const hostUrl = ensureHttps(process.env.TEAMS_HOST_URL || process.env.NEXT_PUBLIC_SITE_URL);
const hostDomain = process.env.TEAMS_HOST_DOMAIN || new URL(hostUrl).hostname;
const appId = process.env.TEAMS_APP_ID || crypto.randomUUID();
const aadAppId = process.env.TEAMS_AAD_APP_ID || "00000000-0000-0000-0000-000000000000";
const appVersion = process.env.TEAMS_APP_VERSION || "1.0.0";
const appNameShort = process.env.TEAMS_APP_NAME_SHORT || "Arrived";
const appNameFull = process.env.TEAMS_APP_NAME_FULL || "Arrived for Microsoft Teams";
const shortDescription = process.env.TEAMS_APP_SHORT_DESCRIPTION || "Personal productivity tab built with Next.js.";
const longDescription = process.env.TEAMS_APP_LONG_DESCRIPTION ||
  "Arrived brings your web experience directly into Microsoft Teams as a personal tab.";
const privacyUrl = process.env.TEAMS_APP_PRIVACY_URL
  ? ensureHttps(process.env.TEAMS_APP_PRIVACY_URL)
  : `${hostUrl}/privacy`;
const termsUrl = process.env.TEAMS_APP_TERMS_URL ? ensureHttps(process.env.TEAMS_APP_TERMS_URL) : `${hostUrl}/terms`;

const replacements = {
  APP_VERSION: appVersion,
  APP_ID: appId,
  HOST_URL: hostUrl,
  HOST_DOMAIN: hostDomain,
  AAD_APP_ID: aadAppId,
  APP_NAME_SHORT: appNameShort,
  APP_NAME_FULL: appNameFull,
  APP_SHORT_DESCRIPTION: shortDescription,
  APP_LONG_DESCRIPTION: longDescription,
  PRIVACY_URL: privacyUrl,
  TERMS_URL: termsUrl
};

const templateString = readFileSync(templatePath, "utf8");
let manifestString = templateString;
for (const [token, value] of Object.entries(replacements)) {
  manifestString = manifestString.replaceAll(`{{${token}}}`, value);
}
const manifest = JSON.parse(manifestString);

mkdirSync(outputDir, { recursive: true });
const manifestPath = join(outputDir, "manifest.json");
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

const assets = ["color.png", "outline.png"];
for (const asset of assets) {
  const src = join(assetsDir, asset);
  if (!existsSync(src)) {
    throw new Error(`Missing ${asset} in teams/assets`);
  }
  copyFileSync(src, join(outputDir, asset));
}

const zipName = `arrived-teams-${appVersion}.zip`;
const zipPath = join(outputDir, zipName);

try {
  execFileSync("zip", ["-r", "-X", zipName, "manifest.json", "color.png", "outline.png"], {
    cwd: outputDir,
    stdio: "inherit"
  });
} catch (error) {
  console.warn("Failed to zip package automatically. You can zip the manifest.json and icon files manually.");
  throw error;
}

console.log(`\nCreated Teams app package at ${zipPath}`);
