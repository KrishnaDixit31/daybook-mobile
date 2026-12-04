import { Text, View } from "react-native";
import colors from "../../theme/colors";
import TaskIcon from "./TaskIcon";

const TaskCard = ({ task }) => {
  return (
    <View className="flex-row items-center bg-surface gap-3 pl-3 pr-2 py-3 border border-line rounded-[20px]">
      
      <TaskIcon name={task.icon} size={20} color={colors.accent} />

      <View className="flex-col gap-0.5">
        <Text className="text-ink text-base font-sans-medium">
          {task.title}
        </Text>
        <Text className="text-muted text-[11px] font-mono">
          {task.time} · {task.category}
        </Text>
      </View>
    </View>
  );
};

export default TaskCard;
