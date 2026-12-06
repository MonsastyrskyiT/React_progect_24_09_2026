import clsx from 'clsx';
import { countCompletedModules, type CourseDetails } from '../Data/courses';

interface CourseCardProps {
  course: CourseDetails;
  isSelected: boolean;
  onSelect: () => void;
}

export default function CourseCard({ course, isSelected, onSelect }: CourseCardProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={clsx(
        'rounded-lg border-2 p-4 text-left shadow-sm hover:shadow-md',
        isSelected ? 'border-blue-700 bg-blue-50' : 'border-gray-300 bg-white',
      )}
    >
      <span className="block text-xl font-bold">{course.title}</span>
      <span className="text-sm">
        Прогрес: {countCompletedModules(course.modules)} / {course.modules.length}
      </span>
    </button>
  );
}
