import clsx from 'clsx';

export interface LessonCardProps {
  topic: string;
  date: string;
  isOnline: boolean;
  zoomLink?: string;
}

export default function LessonCard({ topic, date, isOnline, zoomLink }: LessonCardProps) {
  return (
    <article
      className={clsx(
        'space-y-2 rounded-xl border p-4 text-slate-950',
        isOnline ? 'border-blue-300 bg-blue-100' : 'border-violet-300 bg-violet-100',
      )}
    >
      <p className="text-sm font-medium">{isOnline ? 'Онлайн' : 'Офлайн'}</p>
      <h4 className="text-lg font-semibold">{topic}</h4>
      <p>{date}</p>
      {isOnline && zoomLink && (
        <a
          className="inline-block rounded-md bg-blue-700 px-3 py-2 font-semibold text-white hover:bg-blue-800"
          href={zoomLink}
        >
          Підключитися до Zoom
        </a>
      )}
      {!isOnline && <p>Аудиторія 404. Не забудьте ноутбук!</p>}
    </article>
  );
}
