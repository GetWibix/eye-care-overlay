import React, { useEffect, useState } from "react";
import { getVersion } from "@tauri-apps/api/app";
import { check, Update } from "@tauri-apps/plugin-updater";
import { relaunch } from "@tauri-apps/plugin-process";
import { RefreshCw, Download, CheckCircle2, AlertCircle } from "lucide-react";
import { Language } from "../types";
import { getText } from "../i18n";

interface Props {
  language: Language;
}

export const UpdateCard: React.FC<Props> = ({ language }) => {
  const t = getText(language);
  const [version, setVersion] = useState<string>("1.0.0");
  const [status, setStatus] = useState<
    "idle" | "checking" | "uptodate" | "available" | "downloading" | "error"
  >("idle");
  const [availableUpdate, setAvailableUpdate] = useState<Update | null>(null);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    getVersion()
      .then(setVersion)
      .catch(() => {});
  }, []);

  const handleCheck = async () => {
    setStatus("checking");
    setAvailableUpdate(null);
    setProgress(0);
    try {
      const update = await check();
      if (update) {
        setAvailableUpdate(update);
        setStatus("available");
      } else {
        setStatus("uptodate");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleInstall = async () => {
    if (!availableUpdate) return;
    setStatus("downloading");
    let totalBytes = 0;
    let downloadedBytes = 0;
    try {
      await availableUpdate.downloadAndInstall((event) => {
        if (event.event === "Started") {
          totalBytes = event.data.contentLength ?? 0;
        } else if (event.event === "Progress") {
          downloadedBytes += event.data.chunkLength;
          if (totalBytes > 0) {
            setProgress(
              Math.min(100, Math.round((downloadedBytes / totalBytes) * 100))
            );
          }
        } else if (event.event === "Finished") {
          setProgress(100);
        }
      });
      await relaunch();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="rounded-2xl bg-surface border border-zinc-800/80 p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-zinc-100">
            {t.updatesTitle}
          </h2>
          <p className="text-xs text-zinc-400 tabular-nums">
            {t.currentVersion}: v{version}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {status === "available" && availableUpdate && (
            <button
              onClick={handleInstall}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.installUpdateBtn}</span>
            </button>
          )}

          <button
            onClick={handleCheck}
            disabled={status === "checking" || status === "downloading"}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 disabled:opacity-60 border border-zinc-700/70 text-xs font-medium text-zinc-200 transition-colors"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${
                status === "checking" ? "animate-spin" : ""
              }`}
            />
            <span>
              {status === "checking" ? t.checkingUpdates : t.checkUpdatesBtn}
            </span>
          </button>
        </div>
      </div>

      {status === "uptodate" && (
        <div className="flex items-center gap-2 text-xs text-emerald-400">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{t.upToDate}</span>
        </div>
      )}

      {status === "available" && availableUpdate && (
        <div className="text-xs text-sky-300">
          {t.updateAvailable}{" "}
          <strong className="tabular-nums">v{availableUpdate.version}</strong>
          {availableUpdate.body && (
            <p className="text-zinc-400 mt-1">{availableUpdate.body}</p>
          )}
        </div>
      )}

      {status === "downloading" && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-zinc-300">
            <span>{t.downloadingUpdate}</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-sky-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-2 text-xs text-amber-400">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{t.updateError}</span>
        </div>
      )}
    </section>
  );
};
