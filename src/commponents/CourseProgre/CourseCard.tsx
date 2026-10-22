interface CourseCardProps {
  title: string;
  onSelect: () => void;
}

export default function CourseCard({ title, onSelect }: CourseCardProps) {
  return (
    <div
      className="p-5 m-2 rounded-lg border-2 shadow-sm transition-all hover:shadow-md w-72"
      onClick={onSelect}
    >
      <h2 className="text-xl font-bold ⬜ text-gray-800">{title}</h2>
    </div>
  );
}
