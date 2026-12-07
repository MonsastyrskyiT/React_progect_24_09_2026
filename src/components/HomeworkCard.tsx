import clsx from 'clsx';

export interface HomeworkCardProps {
  title: string;
  course: string;
  isCompleted: boolean;
  score?: number;
}

export default function HomeworkCard({
  title,
  course,
  isCompleted,
  score,
  onSubmit,
}: HomeworkCardProps & { onSubmit: (title: string) => void }) {
  return (
    <article
      className={clsx(
        'space-y-2 rounded-xl border p-4 text-slate-950',
        isCompleted ? 'border-green-300 bg-green-100' : 'border-orange-300 bg-orange-100',
      )}
    >
      <p className="text-sm font-medium">{course}</p>
      <h3 className="text-lg font-semibold">{title}</h3>
      {isCompleted ? (
        <p>{score === undefined ? 'Очікує перевірки...' : `Оцінка: ${score}/100`}</p>
      ) : (
        <button
          type="button"
          className="rounded-md bg-orange-800 px-3 py-2 font-semibold text-white hover:bg-orange-900"
          onClick={() => onSubmit(title)}
        >
          Здати роботу
        </button>
      )}
    </article>
  );
}
