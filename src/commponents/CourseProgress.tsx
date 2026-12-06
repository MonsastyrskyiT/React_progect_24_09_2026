import { countCompletedModules, type CourseDetails } from '../Data/courses';

interface CourseProgressProps {
  course: CourseDetails | undefined;
  onToggleModule: (courseId: string, moduleName: string) => void;
}

export default function CourseProgress({ course, onToggleModule }: CourseProgressProps) {
  if (!course) {
    return (
      <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-gray-600">
        Оберіть курс зі списку, щоб переглянути детальний прогрес.
      </p>
    );
  }

  const completedModules = countCompletedModules(course.modules);
  const totalModules = course.modules.length;
  const percentage = totalModules === 0 ? 0 : Math.round(completedModules / totalModules * 100);

  return (
    <section className="space-y-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold">Прогрес курсу: {course.title}</h2>
      <p className="text-gray-700">{course.description}</p>
      <p>Викладач: {course.teacher}</p>

      <label htmlFor="course-progress" className="block">
        Пройдено модулів: {completedModules} / {totalModules} ({percentage}%)
      </label>
      <progress id="course-progress" className="block w-full accent-blue-700" max={100} value={percentage} />

      <ul className="space-y-2">
        {course.modules.map((module) => (
          <li key={module.name}>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={module.isCompleted}
                onChange={() => onToggleModule(course.id, module.name)}
              />
              {module.name}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
