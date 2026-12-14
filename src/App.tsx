import { useRef, useState } from 'react';
import { courseDetailsData } from './Data/courses';
import CourseCard from './commponents/CourseCard';
import CourseProgress from './commponents/CourseProgress';
import FocusTimer from './commponents/FocusTimer';
import Header from './commponents/Header';
import ProfileEditor from './commponents/ProfileEditor';
import CourseReview from './components/CourseReview';
import HomeworkCard, { type HomeworkCardProps } from './components/HomeworkCard';
import LessonCard, { type LessonCardProps } from './components/LessonCard';
import StudyLogs, { type StudyLogsHandle } from './components/StudyLogs';
import StudyReminder from './components/StudyReminder';
import Section from './commponents/Section';

const lessons: LessonCardProps[] = [
  {
    topic: 'Функціональні компоненти та JSX',
    date: '08.12.2026 о 10:00',
    isOnline: true,
    zoomLink: 'https://zoom.us/j/12345678901',
  },
  {
    topic: 'Пропси та умовний рендеринг',
    date: '09.12.2026 о 12:00',
    isOnline: false,
  },
  {
    topic: 'Стан компонента та useState',
    date: '10.12.2026 о 14:00',
    isOnline: true,
  },
];

const initialHomework: HomeworkCardProps[] = [
  { title: 'Верстка сторінки профілю', course: 'Основи HTML та CSS', isCompleted: true, score: 95 },
  { title: 'Пошук у масиві курсів', course: 'JavaScript Advanced', isCompleted: true },
  { title: 'Створення компонента картки', course: 'React Frontend', isCompleted: false },
];

export default function App() {
  const studyLogsRef = useRef<StudyLogsHandle>(null);
  const [homework, setHomework] = useState(initialHomework);

  const submitHomework = (title: string) => {
    setHomework((previous) =>
      previous.map((assignment) =>
        assignment.title === title ? { ...assignment, isCompleted: true } : assignment,
      ),
    );
  };
  const [searchQuery, setSearchQuery] = useState('');
  const [profile, setProfile] = useState({
    name: 'Tymofii',
    group: 'p-410',
    specialty: 'React Developer',
    isOnline: true,
  });
  const [courses, setCourses] = useState(courseDetailsData);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const selectedCourse = courses.find((course) => course.id === selectedCourseId);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(normalizedQuery),
  );

  const toggleModule = (courseId: string, moduleName: string) => {
    const course = courses.find((item) => item.id === courseId);
    if (!course) return;

    const lessonIndex = course.modules.findIndex((module) => module.name === moduleName);
    if (lessonIndex === -1) return;

    if (!course.modules[lessonIndex].isCompleted) {
      studyLogsRef.current?.addLog(course.title, lessonIndex + 1);
    }

    setCourses((previousCourses) =>
      previousCourses.map((course) =>
        course.id === courseId
          ? {
              ...course,
              modules: course.modules.map((module) =>
                module.name === moduleName
                  ? { ...module, isCompleted: !module.isCompleted }
                  : module,
              ),
            }
          : course,
      ),
    );
  };

  return (
    <>
      <Header studentName={profile.name} />
      <main className="mx-auto max-w-6xl space-y-6 p-4">
        <ProfileEditor profile={profile} onChange={(changes) =>
          setProfile((previous) => ({ ...previous, ...changes }))
        } />

        <div className="space-y-2">
          <p>Група: {profile.group}</p>
          <p>
            Статус: <span className={profile.isOnline ? 'text-green-700' : 'text-red-700'}>
              {profile.isOnline ? 'Онлайн' : 'Офлайн'}
            </span>
          </p>
          <button
            type="button"
            className="rounded bg-blue-700 px-4 py-2 text-white"
            onClick={() => setProfile((previous) => ({ ...previous, isOnline: !previous.isOnline }))}
          >
            {profile.isOnline ? 'Вийти з онлайну' : 'Увійти в онлайн'}
          </button>
        </div>

        <Section title="Розклад">
          <h3 className="mb-3 text-lg font-semibold">Найближчі заняття</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson) => (
              <LessonCard key={lesson.date} {...lesson} />
            ))}
          </div>
        </Section>

        <Section title="Мої курси">
          <label htmlFor="course-search" className="mb-1 block">Пошук курсів</label>
          <input
            id="course-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="mb-4 w-full rounded border p-2"
          />

          {filteredCourses.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  isSelected={course.id === selectedCourseId}
                  onSelect={() => setSelectedCourseId(course.id)}
                />
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Курсів не знайдено.</p>
          )}
        </Section>

        <div className="grid gap-6 md:grid-cols-2">
          <CourseProgress course={selectedCourse} onToggleModule={toggleModule} />
          <FocusTimer />
        </div>

        <Section title="Мої домашки">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {homework.map((assignment) => (
              <HomeworkCard key={assignment.title} {...assignment} onSubmit={submitHomework} />
            ))}
          </div>
        </Section>
        <Section title="Мої оцінки">
          <p>Тут будуть оцінки та відгуки викладачів.</p>
        </Section>
        <Section title="Відгуки про курс">
          <CourseReview />
        </Section>
        <Section title="Нагадування про навчання">
          <StudyReminder />
        </Section>
        <Section title="Історія активності">
          <StudyLogs ref={studyLogsRef} />
        </Section>
      </main>
    </>
  );
}
