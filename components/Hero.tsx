export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-gray-950 to-black py-28">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h1 className="text-5xl font-extrabold md:text-7xl">
          Welcome to{" "}
          <span className="text-purple-400">JaanERead</span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-300 md:text-xl">
          Discover unforgettable stories, support talented writers, and publish
          your own novels for free or earn from premium content.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <button className="rounded-xl bg-purple-600 px-8 py-4 font-semibold transition hover:bg-purple-700">
            Start Reading
          </button>

          <button className="rounded-xl border border-purple-500 px-8 py-4 font-semibold transition hover:bg-purple-900">
            Become a Writer
          </button>
        </div>
      </div>
    </section>
  );
}