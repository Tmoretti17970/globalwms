import Sidebar from "@/components/layout/Sidebar";

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Settings</h1>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <h2 className="text-xl font-semibold mb-4">Warehouse Configuration</h2>
          <p className="text-slate-500 dark:text-slate-400">
            Configure your warehouse zones, locations, and system preferences.
          </p>
        </div>
      </main>
    </div>
  );
}
