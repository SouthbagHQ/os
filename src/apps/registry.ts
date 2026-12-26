import type { AppManifest } from "./types";
import { mountCompliance } from "./compliance";
import { mountSettings } from "./settings";

/**
 * The full Southbag app set. Apps without a `mount` open a placeholder.
 *
 * Order is the order they appear in the launcher.
 *
 * An app with a `url` is that service, live at its own origin — verified
 * 2026-11-04. Nothing is framed. On the device every app, built-in or not, is
 * a Southbag Browser window (image/shell-extra/cgi-bin/launch); off it a
 * service opens through the Browser web app (src/apps/Browser.svelte).
 */
export const APPS: AppManifest[] = [
  { id: "files", name: "Files", url: "https://drive.southbag.cc/", size: { width: 760, height: 480 }, min: { width: 420, height: 280 } },
  { id: "banking", name: "Banking", url: "https://banking.southbag.cc/", size: { width: 680, height: 520 }, min: { width: 400, height: 320 } },
  { id: "office", name: "Office", url: "https://office.southbag.cc/", size: { width: 820, height: 560 }, min: { width: 440, height: 320 } },
  { id: "chat", name: "Chat", url: "https://social.southbag.cc/", size: { width: 560, height: 600 }, min: { width: 360, height: 320 } },
  { id: "code", name: "Code", url: "https://code.southbag.cc/", size: { width: 880, height: 580 }, min: { width: 480, height: 320 } },
  { id: "terminal", name: "Terminal", size: { width: 640, height: 420 }, min: { width: 360, height: 240 } },
  { id: "branches", name: "Branch locator", url: "https://branch-locator.southbag.cc/", size: { width: 720, height: 520 }, min: { width: 400, height: 320 } },
  { id: "lore", name: "Lore", url: "https://lore.southbag.cc/", size: { width: 700, height: 540 }, min: { width: 400, height: 320 } },
  { id: "kevin", name: "Kevin", size: { width: 520, height: 560 }, min: { width: 360, height: 320 } },
  { id: "browser", name: "Browser", size: { width: 900, height: 620 }, min: { width: 400, height: 300 } },
  { id: "settings", name: "Settings", mount: mountSettings, size: { width: 640, height: 560 }, min: { width: 400, height: 320 } },
  { id: "compliance", name: "Compliance", mount: mountCompliance, size: { width: 640, height: 600 }, min: { width: 400, height: 320 } },
];

export function appById(id: string): AppManifest | undefined {
  return APPS.find((app) => app.id === id);
}
