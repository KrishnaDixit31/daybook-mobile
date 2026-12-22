import colors from "@/theme/colors";
import { Check } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

const LectureCard = ({ day, completed, onToggle }) => {
  return (
    <View className="flex-row items-center bg-surface gap-3 px-4 py-3 border border-line rounded-3xl">
      <View className=" gap-0.5">
        <Text className="text-ink text-lg font-sans-semibold">
          Day {day.day}
        </Text>

        <View className="flex-row gap-3">
          <Text className="text-accent text-sm font-mono-medium">
            Lecture {day.startLecture} - {day.endLecture}
          </Text>
          <Text className="text-muted text-sm font-mono">· {day.date}</Text>
        </View>
      </View>

      <Pressable
        onPress={onToggle}
        className={`ml-auto w-8 h-8 flex justify-center items-center rounded-full border-2 ${
          completed
            ? "border-transparent bg-accent"
            : "border-line bg-transparent"
        }`}
      >
        <Check size={20} color={colors.line} />
      </Pressable>
    </View>
  );
};

export default LectureCard;
