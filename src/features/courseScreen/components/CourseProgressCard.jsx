import { Text, View } from "react-native";

const CourseProgressCard = ({ course }) => {
  return (
    <View className="bg-surface border border-line rounded-3xl p-4 gap-3">
      <View className="flex-row items-start justify-between gap-4">
        <View className="flex-1 gap-1">
          <Text className="text-ink text-2xl font-serif">{course.title}</Text>

          <Text className="text-muted text-[13px] font-mono">
            {course.totalLectures} lectures · Day {course.currentDay} of{" "}
            {course.totalDays}
          </Text>
        </View>

        <Text className="text-accent text-4xl font-serif">
          {course.progress}%
        </Text>
      </View>

      <View className="h-1.5 bg-line rounded-full overflow-hidden">
        <View
          className="h-full bg-accent rounded-full"
          style={{ width: `${course.progress}%` }}
        />
      </View>
    </View>
  );
};

export default CourseProgressCard;
