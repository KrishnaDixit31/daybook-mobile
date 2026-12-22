import { useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { courses } from "../../../NOTES.md/dummyCourses";
import BottomBlur from "../../components/ui/BottomBlur";
import CourseLectureList from "../../features/courseScreen/components/CourseLectureList";
import CourseProgressCard from "../../features/courseScreen/components/CourseProgressCard";
import CourseInfo from "../../features/courseScreen/components/courseInfo";
import Header from "../../features/courseScreen/components/header";

export default function Courses() {
  const [selectedCourseId, setSelectedCourseId] = useState(
    courses[0]?.id ?? null,
  );
  const selectedCourse = courses.find(
    (course) => course.id === selectedCourseId,
  );

  return (
    <SafeAreaView className="flex-1 bg-background px-3">
      <View className="flex-1 gap-3.5">
        <Header />
        <View className="flex-row flex-wrap justify-start gap-3">
          {courses.map((course) => (
            <CourseInfo
              key={course.id}
              course={course}
              selected={course.id === selectedCourseId}
              click={() => setSelectedCourseId(course.id)}
            />
          ))}
        </View>
        {selectedCourse && (
          <View className="gap-3.5">
            <CourseProgressCard course={selectedCourse} />
            <CourseLectureList course={selectedCourse} />
          </View>
        )}
        <BottomBlur />
      </View>
    </SafeAreaView>
  );
}
