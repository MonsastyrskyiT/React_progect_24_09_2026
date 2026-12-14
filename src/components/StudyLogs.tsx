import { useImperativeHandle, useRef, useState, type Ref } from 'react';

export interface StudyLogsHandle {
  addLog: (courseTitle: string, lessonNumber: number) => void;
}

const timeFormat = new Intl.DateTimeFormat('uk-UA', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

export default function StudyLogs({ ref }: { ref: Ref<StudyLogsHandle> }) {
  const logs = useRef<string[]>([]);
  const [visibleLogs, setVisibleLogs] = useState<string[] | null>(null);

  function addLog(courseTitle: string, lessonNumber: number) {
    const time = timeFormat.format(new Date());
    logs.current.push(`[${time}] Пройдено урок №${lessonNumber} курсу «${courseTitle}»`);
  }

  useImperativeHandle(ref, () => ({ addLog }), []);

  return (
    <div className="space-y-3">
      <button
        type="button"
        aria-expanded={visibleLogs !== null}
        className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
        onClick={() => setVisibleLogs(visibleLogs === null ? [...logs.current] : null)}
      >
        {visibleLogs === null ? 'Показати історію логів' : 'Приховати історію логів'}
      </button>
      {visibleLogs && (
        visibleLogs.length > 0 ? (
          <ul className="space-y-2 rounded-md bg-slate-100 p-4">
            {visibleLogs.map((log, index) => <li key={index}>{log}</li>)}
          </ul>
        ) : (
          <p>Історія активності поки порожня.</p>
        )
      )}
    </div>
  );
}
