import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="text-center max-w-2xl px-6">
        <h1 className="text-5xl font-bold mb-4">GlobalWMS</h1>
        <p className="text-xl text-slate-300 mb-8">
          Modern Warehouse Management System
        </p>
        <p className="text-slate-400 mb-12">
          Manage inventory, process orders, track shipments, and streamline
          your warehouse operations — all in one place.
        </p>
        <Link
          href="/dashboard"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
