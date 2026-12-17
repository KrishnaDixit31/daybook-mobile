import { Check } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import colors from "../../theme/colors";
import TaskIcon from "./TaskIcon";

const TaskCard = ({ task }) => {
  const [tick, setTick] = useState(task.completed);

  return (
    <View className="flex-row items-center bg-surface gap-3 px-3 py-3 border border-line rounded-[20px]">
      <TaskIcon name={task.icon} />

      <View className="flex-1 flex-col gap-0.5">
        <Text
          className="text-ink text-base font-sans-semibold flex-1"
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {task.title}
        </Text>
        <Text className="text-muted text-[11px] font-mono">
          {task.time} · {task.category}
        </Text>
      </View>

      <Pressable
        onPress={() => setTick((prev) => !prev)}
        className={`ml-auto w-8 h-8 flex justify-center items-center rounded-full border-2 ${tick ? "border-transparent" : "border-line"}  ${tick ? "bg-accent" : "bg-transparent"}`}
      >
        <Check size={20} color={colors.line} />
      </Pressable>
    </View>
  );
};

export default TaskCard;
