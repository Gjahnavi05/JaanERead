type CategoryCardProps = {
  title: string;
};

export default function CategoryCard({
  title,
}: CategoryCardProps) {
  return (
    <div className="rounded-xl bg-purple-800 p-6 text-center text-xl font-bold transition hover:bg-purple-700">
      {title}
    </div>
  );
}