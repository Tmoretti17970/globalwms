import Sidebar from "@/components/layout/Sidebar";

export default function DashboardPage() {
  const stats = [
    { label: "Total Items", value: "0", color: "bg-blue-500" },
    { label: "Pending Orders", value: "0", color: "bg-yellow-500" },
    { label: "Shipments Today", value: "0", color: "bg-green-500" },
    { label: "Low Stock Alerts", value: "0", color: "bg-red-500" },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6"
            >
              <div className={`w-3 h-3 rounded-full ${stat.color} mb-3`} />
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
              <p className="text-3xl font-bold mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <p className="text-slate-500 dark:text-slate-400">
            No recent activity yet. Start by adding inventory items.
          </p>
        </div>
      </main>
    </div>
  );
}
