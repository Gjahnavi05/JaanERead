export default function WriterDashboard() {
  return (
    <main className="min-h-screen bg-gray-950 p-10 text-white">
      <h1 className="text-4xl font-bold">Writer Dashboard</h1>

      <div className="mt-8 grid gap-6 md:grid-cols-4">
        <div className="rounded-xl bg-gray-900 p-6">
          Publish Story
        </div>

        <div className="rounded-xl bg-gray-900 p-6">
          My Stories
        </div>

        <div className="rounded-xl bg-gray-900 p-6">
          Earnings
        </div>

        <div className="rounded-xl bg-gray-900 p-6">
          Analytics
        </div>
      </div>
    </main>
  );
}