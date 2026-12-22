import { useMemo, useState } from "react";
import { FlatList } from "react-native";
import LectureCard from "./lectureCard";

const CourseLectureList = ({ course }) => {
  const { id: courseId, totalLectures, dailyLectures, startDate } = course;

  // Store completed day numbers
  const [completedDays, setCompletedDays] = useState([]);

  const days = useMemo(() => {
    const totalDays = Math.ceil(totalLectures / dailyLectures);

    return Array.from({ length: totalDays }, (_, index) => {
      const day = index + 1;

      const date = new Date(`${startDate}T12:00:00`);
      date.setDate(date.getDate() + index);

      return {
        id: String(day),
        day,
        startLecture: index * dailyLectures + 1,
        endLecture: Math.min(day * dailyLectures, totalLectures),
        date: date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };
    });
  }, [totalLectures, dailyLectures, startDate]);

  // Toggle completion status
  const toggleDay = (day) => {
    setCompletedDays((prev) => {
      const alreadyCompleted = prev.some(
        (item) => item.courseId === courseId && item.day === day,
      );

      if (alreadyCompleted) {
        return prev.filter(
          (item) => !(item.courseId === courseId && item.day === day),
        );
      }

      return [...prev, { courseId, day }];
    });
  };

  return (
    <FlatList
      data={days}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <LectureCard
          day={item}
          completed={completedDays.some(
            (currDay) =>
              currDay.courseId === courseId && currDay.day === item.day,
          )}
          onToggle={() => toggleDay(item.day)}
        />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        gap: 10,
        paddingBottom: 325,
      }}
    />
  );
};

export default CourseLectureList;
