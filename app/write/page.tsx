"use client";

import Link from "next/link";

export default function WritePage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">
          My Stories
        </h1>

        <Link
          href="/story/create"
          className="rounded-lg bg-purple-600 px-5 py-3 hover:bg-purple-700"
        >
          ➕ Create New Story
        </Link>
      </div>

      <div className="rounded-xl bg-gray-900 p-8 text-center">

        <h2 className="text-2xl font-bold">
          No Stories Yet
        </h2>

        <p className="mt-3 text-gray-400">
          Create your first story and start writing.
        </p>

      </div>

    </main>
  );
}