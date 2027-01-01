import { updateTaskCompletion } from "@/database/taskQueries";
import { Check } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import colors from "../../theme/colors";
import { formatTaskTime } from "../../utils/dateUtils";
import TaskIcon from "./TaskIcon";

const TaskCard = ({ task, onCompletionChange }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggleTask = async (task) => {
    const newStatus = !task.completed;

    setIsUpdating(true);
    try {
      await updateTaskCompletion(task.id, newStatus);
      onCompletionChange(task.id, newStatus);
    } catch (error) {
      console.log("Task Completion Error:", error);
    } finally {
      setIsUpdating(false);
    }
  };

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
          {formatTaskTime(task.time)} · {task.category}
        </Text>
      </View>

      <Pressable
        onPress={() => handleToggleTask(task)}
        disabled={isUpdating}
        className={`ml-auto w-8 h-8 flex justify-center items-center rounded-full border-2 ${task.completed ? "border-transparent" : "border-line"}  ${task.completed ? "bg-accent" : "bg-transparent"}`}
      >
        <Check size={20} color={colors.line} />
      </Pressable>
    </View>
  );
};

export default TaskCard;
