import Sidebar from "@/components/layout/Sidebar";

export default function InventoryPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Inventory</h1>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
            + Add Item
          </button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <p className="text-slate-500 dark:text-slate-400">
            No inventory items yet. Click &quot;Add Item&quot; to get started.
          </p>
        </div>
      </main>
    </div>
  );
}
