"use client";

import { useEffect, useState, useCallback } from "react";

interface CodeScanningRawData {
  created_at?: string;
  updated_at?: string;
  fixed_at?: string | null;
  dismissed_at?: string | null;
  dismissed_reason?: string | null;
  html_url?: string;
}

export interface CodeScanningAlert {
  id: string;
  alertNumber: number;
  state: string;
  severity: string | null;
  securitySeverityLevel: string | null;
  ruleId: string | null;
  ruleName: string | null;
  ruleDescription: string | null;
  toolName: string | null;
  toolVersion: string | null;
  commitSha: string | null;
  ref: string | null;
  filePath: string | null;
  startLine: number | null;
  endLine: number | null;
  rawData: CodeScanningRawData | null;
  createdAtDb: string;
  updatedAtDb: string;
}

type FilterMode = "all" | "open" | "archived";

function formatDate(dateString?: string | null): string {
  if (!dateString) return "—";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function getSeverityBadgeClass(severity: string | null, isOpen: boolean): string {
  if (!isOpen) {
    return "bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-500 border border-zinc-300 dark:border-zinc-700";
  }

  switch (severity?.toLowerCase()) {
    case "critical":
      return "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800";
    case "high":
    case "error":
      return "bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300 border border-orange-200 dark:border-orange-800";
    case "medium":
    case "warning":
      return "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800";
    case "low":
    case "note":
      return "bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800";
    default:
      return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700";
  }
}

export default function CodeScanningTable() {
  const [alerts, setAlerts] = useState<CodeScanningAlert[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterMode>("all");

  const fetchAlerts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/github/code-scanning/alerts");
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Erreur lors du chargement des alertes");
      }
      setAlerts(data.alerts || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  const handleSync = async () => {
    setSyncing(true);
    setError(null);
    setSyncMessage(null);
    try {
      const res = await fetch("/api/github/code-scanning/sync");
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || data.error || "Échec de la synchronisation GitHub");
      }
      setAlerts(data.alerts || []);
      setSyncMessage(
        `${data.totalSyncedInDb ?? 0} alerte(s) synchronisée(s) depuis GitHub.`
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erreur de synchronisation");
    } finally {
      setSyncing(false);
    }
  };

  const openCount = alerts.filter((a) => a.state === "open").length;
  const archivedCount = alerts.length - openCount;

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === "open") return alert.state === "open";
    if (filter === "archived") return alert.state !== "open";
    return true;
  });

  return (
    <section className="w-full max-w-5xl mt-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Vulnérabilités Code Scanning
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Suivi des alertes de sécurité GitHub. Les alertes non-ouvertes sont grisées et archivées.
          </p>
        </div>

        <button
          onClick={handleSync}
          disabled={syncing}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:opacity-50 transition-colors cursor-pointer"
        >
          {syncing ? "Synchronisation..." : "Synchroniser GitHub"}
        </button>
      </div>

      {/* Filters & Stats */}
      <div className="px-6 py-3 bg-zinc-50 dark:bg-zinc-950/50 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              filter === "all"
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            Toutes ({alerts.length})
          </button>
          <button
            onClick={() => setFilter("open")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              filter === "open"
                ? "bg-red-600 text-white"
                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            Ouvertes ({openCount})
          </button>
          <button
            onClick={() => setFilter("archived")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              filter === "archived"
                ? "bg-zinc-600 text-white"
                : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            Résolues / Archivées ({archivedCount})
          </button>
        </div>

        {syncMessage && (
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {syncMessage}
          </span>
        )}
      </div>

      {error && (
        <div className="mx-6 mt-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="p-8 text-center text-sm text-zinc-500">
            Chargement des vulnérabilités...
          </div>
        ) : filteredAlerts.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-500">
            Aucune vulnérabilité trouvée pour ce filtre.
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs uppercase text-zinc-500 dark:text-zinc-400 bg-zinc-50/50 dark:bg-zinc-900/50">
                <th className="py-3 px-4 font-semibold">#</th>
                <th className="py-3 px-4 font-semibold">Vulnérabilité / Règle</th>
                <th className="py-3 px-4 font-semibold">Sévérité</th>
                <th className="py-3 px-4 font-semibold">État</th>
                <th className="py-3 px-4 font-semibold">Fichier & Outil</th>
                <th className="py-3 px-4 font-semibold">Dates</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
              {filteredAlerts.map((alert) => {
                const isOpen = alert.state === "open";
                const severityLabel = alert.securitySeverityLevel || alert.severity || "unknown";
                const detectedAt = alert.rawData?.created_at || alert.createdAtDb;
                const resolvedOrUpdatedAt =
                  alert.rawData?.fixed_at ||
                  alert.rawData?.dismissed_at ||
                  alert.rawData?.updated_at ||
                  alert.updatedAtDb;

                return (
                  <tr
                    key={alert.id}
                    className={
                      isOpen
                        ? "hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                        : "bg-zinc-100/80 dark:bg-zinc-950/60 text-zinc-400 dark:text-zinc-500 opacity-60 grayscale transition-colors"
                    }
                  >
                    <td className="py-3.5 px-4 font-mono text-xs whitespace-nowrap">
                      #{alert.alertNumber}
                    </td>

                    <td className="py-3.5 px-4 max-w-xs">
                      <div
                        className={`font-medium ${
                          isOpen
                            ? "text-zinc-900 dark:text-zinc-100"
                            : "line-through text-zinc-500 dark:text-zinc-500"
                        }`}
                      >
                        {alert.ruleName || alert.ruleId || "Règle inconnue"}
                      </div>
                      {alert.ruleDescription && (
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5" title={alert.ruleDescription}>
                          {alert.ruleDescription}
                        </p>
                      )}
                      {alert.ruleId && (
                        <span className="inline-block text-[11px] font-mono text-zinc-400 mt-0.5">
                          {alert.ruleId}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getSeverityBadgeClass(
                          severityLabel,
                          isOpen
                        )}`}
                      >
                        {severityLabel}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {isOpen ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                          Ouverte
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-300 dark:border-zinc-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                          Archivée ({alert.state})
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-mono text-xs truncate max-w-[200px]" title={alert.filePath || ""}>
                        {alert.filePath || "—"}
                        {alert.startLine ? `:${alert.startLine}` : ""}
                      </div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">
                        {alert.toolName || "Scanner"}{" "}
                        {alert.toolVersion ? `v${alert.toolVersion}` : ""}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap text-xs">
                      <div>
                        <span className="text-zinc-400">Détectée : </span>
                        <span>{formatDate(detectedAt)}</span>
                      </div>
                      <div className="mt-0.5">
                        <span className="text-zinc-400">
                          {isOpen ? "MàJ : " : "Résolue : "}
                        </span>
                        <span>{formatDate(resolvedOrUpdatedAt)}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
