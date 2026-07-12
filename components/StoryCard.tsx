type StoryCardProps = {
  title: string;
  author: string;
  genre: string;
};

export default function StoryCard({
  title,
  author,
  genre,
}: StoryCardProps) {
  return (
    <div className="rounded-2xl bg-gray-900 p-5 transition hover:scale-105 hover:bg-gray-800">
      <div className="h-52 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500"></div>

      <h2 className="mt-4 text-xl font-bold">{title}</h2>

      <p className="text-gray-400">{author}</p>

      <span className="mt-3 inline-block rounded-full bg-purple-700 px-3 py-1 text-sm">
        {genre}
      </span>
    </div>
  );
}