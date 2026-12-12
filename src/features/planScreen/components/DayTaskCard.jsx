import { Text, View } from "react-native";

const DayTaskCard = ({ task }) => {
  return (
    <View className="flex-row h-14 items-center bg-surface gap-3 px-3.5 py-3 border border-line rounded-2xl">
      <Text className="text-muted text-xs font-mono">{task.time} PM</Text>
      <Text className="text-ink text-base font-sans-semibold">
        {task.title}
      </Text>
    </View>
  );
};

export default DayTaskCard;
