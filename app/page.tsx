import DoraDashboard from "./components/DoraDashboard";
import CodeScanningTable from "./components/CodeScanningTable";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-zinc-50 dark:bg-zinc-950 font-sans">
      <main className="flex flex-col items-center max-w-5xl w-full">
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-100 tracking-tight text-center">
          OpenCode Agents & DORA Dashboard
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2 text-center text-sm">
          Real-time delivery performance metrics and local/cloud AI agent orchestration.
        </p>

        <Suspense fallback={<div className="text-zinc-500 my-6">Loading DORA metrics...</div>}>
          <DoraDashboard />
        </Suspense>

        <CodeScanningTable />
      </main>
    </div>
  );
}
