import { Pressable, Text, View } from "react-native";

const CourseInfo = ({ course, selected, click }) => {
  return (
    <View>
      <Pressable
        onPress={click}
        className={`h-9 px-4 border rounded-full ${selected ? "bg-accent border-transparent" : "bg-transparent border-line"} items-center justify-center`}
      >
        <Text
          className={`text-[13.5px] font-semibold ${selected ? "text-background" : "text-ink"}`}
        >
          {course.title}
        </Text>
      </Pressable>
    </View>
  );
};

export default CourseInfo;
