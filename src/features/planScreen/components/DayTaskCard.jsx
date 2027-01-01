import colors from "@/theme/colors";
import { Check } from "lucide-react-native";
import { Text, View } from "react-native";
import { formatTaskTime } from "../../../utils/dateUtils";

const DayTaskCard = ({ task }) => {
  return (
    <View className="flex-row h-14 items-center bg-surface gap-3 px-3.5 py-3 border border-line rounded-2xl">
      <Text className="text-muted text-xs font-mono">
        {formatTaskTime(task.time)}
      </Text>
      <Text
        className="text-ink text-base font-sans-semibold flex-1"
        numberOfLines={1}
        ellipsizeMode="tail"
      >
        {task.title}
      </Text>
      <View
        className={`ml-auto w-6 h-6 flex justify-center items-center rounded-full border-2 ${task.completed ? "border-accent" : "border-transparent"}`}
      >
        <Check
          size={15}
          color={task.completed ? colors.accent : "transparent"}
        />
      </View>
    </View>
  );
};

export default DayTaskCard;
