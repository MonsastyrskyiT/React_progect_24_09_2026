import { useEffect, useState, type MouseEvent as ReactMouseEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import "@/App.css";
import CourseCard from "@/components/CourseProgress/CourseCard";
import Section from "@/shared/ui/Section";
import ProfileEditor from "@/components/ProfileEditor";
import { courseDetailsData, type CourseDetails } from "@/shared/api/mocks/courses";
import FocusTimer from "@/components/FocusTimer";
import CourseProgressWrapper from "@/components/CourseProgress/CourseProgressWrapper";
import api from "@/shared/api/client";
import { fetchCoursesThunk, selectCourse } from "@/entities/course/model/coursesSilice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";



export default function DassboaedPage() {
  const [userProfile, setUserProfile] = useState({
    name: "Tymofii",
    group: "p-410",
    isOnline: true,
  });

const dispatch = useAppDispatch();
const { items, selectedCourseId, searchQuery, status, error } = 
  useAppSelector((state) => state.courses);

useEffect(() => {
  if (status === "idle") {
    dispatch(fetchCoursesThunk());
  }
}, [status, dispatch]);

const filteredCourses = items.filter((c) =>
  c.title.toLowerCase().includes(searchQuery.toLowerCase()),
);

const coursesContent =
  status === "loading" ? (
    <div>Завантаження курсів...</div>
  ) : status === "failed" ? (
    <div>Помилка завантаження курсів: {error}</div>
  ) : filteredCourses.length > 0 ? (
    filteredCourses.map((course) => (
      <CourseCard
        key={course.id}
        {...course}
        onSelect={() => dispatch(selectCourse(course.id))}
      />
    ))
  ) : (
    <div>Курси не знайдено.</div>
  );

  
  function handleProfileUpdate(event: ReactMouseEvent<HTMLButtonElement>): void {
    throw new Error("Function not implemented.");
  }

  return (
    <div>
      

      

      <ProfileEditor />

      <div className="p-5 m-2 w-72">
        <p className=" text-gray-600 mt-2">Група: {userProfile.group}</p>
        <p className=" text-gray-600 mt-2">
          Статус:{" "}
          {userProfile.isOnline ? (
            <span className=" text-green-500">Онлайн</span>
          ) : (
            <span className=" text-red-500">Офлайн</span>
          )}
        </p>
        <button
          className="mt-2 px-4 py-2  bg-blue-500 ⬜ text-white rounded"
          onClick={handleProfileUpdate}
        >
          {userProfile.isOnline ? "Вийти з онлайну" : "Увійти в онлайн"}
        </button>
      </div>

      <Section title="My Courses">
        
        <div className="flex flex-wrap">{coursesContent}</div>
        

        <p>
          Search query: <strong>{searchQuery}</strong>
        </p>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {filteredCourses.length !== 0 ? (
            filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                onSelect={() => dispatch(selectCourse(course.id))}
                completedModules={0}
                modules={[]}
              />
            ))
          ) : (
            <p className="text-gray-500">No courses found.</p>
          )}
        </div>
      </Section>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <aside className="w-full   flex flex-col gap-6">
          <CourseProgressWrapper id={selectedCourseId} />

          <FocusTimer />
        </aside>

        <Section title="My classwork">
          <p>Here you can find all your classwork and assignments.</p>
        </Section>

        <Section title="My grades">
          <p>
            Here you can find all your grades and feedback from your teachers.
          </p>
        </Section>
      </div>
    </div>
  );
}

