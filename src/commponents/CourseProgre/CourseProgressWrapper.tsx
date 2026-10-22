import type { CourseDetails } from "../../Data/courses";
import { courseDetailsData } from "../../Data/courses";
import { Suspense, useEffect, useState } from "react";
import CourseProgress from "./CourseProgress";
import CourseProgressSkeleton from "./CourseProgressSkeleton";

const fetchCourseDetails = (id: string): Promise<CourseDetails> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const course = courseDetailsData.find((c) => c.id === id);
      if (course) resolve(course);
      else reject(new Error(`Cannot find course with id ${id}`));
    }, 2000);
  });
};

interface CourseProgressWrapperProps {
  id: string | null;
}

export default function CourseProgressWrapper({
  id,
}: CourseProgressWrapperProps) {
  const [coursePromise, setCoursePromise] =
    useState<Promise<CourseDetails> | null>(null);

  useEffect(() => {
    if (!id) {
      setCoursePromise(null);
      return;
    }

    setCoursePromise(fetchCourseDetails(id));
  }, [id]);

  if (!id) {
    return (
      <div className="bg-white p-6 mt-5 rounded-xl shadow-sm border border-dashed border-gray-300 text-center text-gray-500">
        <p>Оберіть курс зі списку, щоб переглянути детальний прогрес.</p>
      </div>
    );
  }

  if (!coursePromise) {
    return (
      <div className="bg-white p-6 mt-5 rounded-xl shadow-sm border border-dashed border-gray-300 text-center text-gray-500">
        <p>Завантаження...</p>
      </div>
    );
  }

  return (
    <Suspense key={id} fallback={<CourseProgressSkeleton />}>
      <CourseProgress coursePromise={coursePromise} id={id} />
    </Suspense>
  );
}
