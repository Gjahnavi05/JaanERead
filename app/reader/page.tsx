export default function ReaderDashboard() {
  return (
    <main className="min-h-screen bg-gray-950 p-10 text-white">
      <h1 className="text-4xl font-bold">Reader Dashboard</h1>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl bg-gray-900 p-6">
          My Library
        </div>

        <div className="rounded-xl bg-gray-900 p-6">
          Reading History
        </div>

        <div className="rounded-xl bg-gray-900 p-6">
          Bookmarks
        </div>
      </div>
    </main>
  );
}