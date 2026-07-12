export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-gray-950 p-10 text-white">
      <h1 className="text-4xl font-bold">Admin Dashboard</h1>

      <div className="mt-8 grid gap-6 md:grid-cols-4">
        <div className="rounded-xl bg-gray-900 p-6">Users</div>

        <div className="rounded-xl bg-gray-900 p-6">Stories</div>

        <div className="rounded-xl bg-gray-900 p-6">Payments</div>

        <div className="rounded-xl bg-gray-900 p-6">Reports</div>
      </div>
    </main>
  );
}